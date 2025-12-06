import { Octokit } from '@octokit/rest';

export interface GitHubConfig {
  token: string;
  owner: string;
  repo: string;
}

export interface CreateBranchParams {
  branchName: string;
  baseBranch?: string;
}

export interface CommitParams {
  branch: string;
  message: string;
  files: Array<{
    path: string;
    content: string;
    encoding?: 'utf-8' | 'base64';
  }>;
}

class GitHubService {
  private octokit: Octokit | null = null;
  private config: GitHubConfig | null = null;

  initialize(config: GitHubConfig) {
    this.config = config;
    this.octokit = new Octokit({
      auth: config.token,
    });
  }

  isInitialized(): boolean {
    return this.octokit !== null && this.config !== null;
  }

  async getBranches(): Promise<string[]> {
    if (!this.octokit || !this.config) {
      throw new Error('GitHub service não foi inicializado. Configure o token e repositório primeiro.');
    }

    try {
      const { data } = await this.octokit.repos.listBranches({
        owner: this.config.owner,
        repo: this.config.repo,
      });
      return data.map((branch) => branch.name);
    } catch (error: any) {
      throw new Error(`Erro ao buscar branches: ${error.message}`);
    }
  }

  async createBranch({ branchName, baseBranch = 'main' }: CreateBranchParams): Promise<void> {
    if (!this.octokit || !this.config) {
      throw new Error('GitHub service não foi inicializado. Configure o token e repositório primeiro.');
    }

    try {
      // Obter SHA do commit da branch base
      const { data: refData } = await this.octokit.git.getRef({
        owner: this.config.owner,
        repo: this.config.repo,
        ref: `heads/${baseBranch}`,
      });

      const baseSha = refData.object.sha;

      // Criar nova branch
      await this.octokit.git.createRef({
        owner: this.config.owner,
        repo: this.config.repo,
        ref: `refs/heads/${branchName}`,
        sha: baseSha,
      });
    } catch (error: any) {
      if (error.status === 422 && error.message.includes('already exists')) {
        throw new Error(`A branch "${branchName}" já existe.`);
      }
      throw new Error(`Erro ao criar branch: ${error.message}`);
    }
  }

  async createCommit({ branch, message, files }: CommitParams): Promise<string> {
    if (!this.octokit || !this.config) {
      throw new Error('GitHub service não foi inicializado. Configure o token e repositório primeiro.');
    }

    try {
      // Obter SHA do último commit da branch
      const { data: refData } = await this.octokit.git.getRef({
        owner: this.config.owner,
        repo: this.config.repo,
        ref: `heads/${branch}`,
      });

      const baseSha = refData.object.sha;

      // Obter tree atual
      const { data: commitData } = await this.octokit.git.getCommit({
        owner: this.config.owner,
        repo: this.config.repo,
        commit_sha: baseSha,
      });

      const { data: treeData } = await this.octokit.git.getTree({
        owner: this.config.owner,
        repo: this.config.repo,
        tree_sha: commitData.tree.sha,
        recursive: 'true',
      });

      // Criar blobs para os arquivos
      const tree: any[] = [];
      
      for (const file of files) {
        const content = file.encoding === 'base64' 
          ? file.content 
          : Buffer.from(file.content).toString('base64');

        const { data: blobData } = await this.octokit.git.createBlob({
          owner: this.config.owner,
          repo: this.config.repo,
          content,
          encoding: 'base64',
        });

        tree.push({
          path: file.path,
          mode: '100644',
          type: 'blob',
          sha: blobData.sha,
        });
      }

      // Manter arquivos existentes que não foram modificados
      const existingPaths = new Set(files.map((f) => f.path));
      for (const item of treeData.tree) {
        if (item.type === 'blob' && !existingPaths.has(item.path)) {
          tree.push({
            path: item.path,
            mode: item.mode,
            type: item.type,
            sha: item.sha,
          });
        }
      }

      // Criar novo tree
      const { data: newTreeData } = await this.octokit.git.createTree({
        owner: this.config.owner,
        repo: this.config.repo,
        base_tree: commitData.tree.sha,
        tree,
      });

      // Criar commit
      const { data: newCommit } = await this.octokit.git.createCommit({
        owner: this.config.owner,
        repo: this.config.repo,
        message,
        tree: newTreeData.sha,
        parents: [baseSha],
      });

      // Atualizar referência da branch
      await this.octokit.git.updateRef({
        owner: this.config.owner,
        repo: this.config.repo,
        ref: `heads/${branch}`,
        sha: newCommit.sha,
      });

      return newCommit.sha;
    } catch (error: any) {
      throw new Error(`Erro ao criar commit: ${error.message}`);
    }
  }

  async getRepositoryInfo() {
    if (!this.octokit || !this.config) {
      throw new Error('GitHub service não foi inicializado.');
    }

    try {
      const { data } = await this.octokit.repos.get({
        owner: this.config.owner,
        repo: this.config.repo,
      });
      return {
        name: data.name,
        fullName: data.full_name,
        description: data.description,
        defaultBranch: data.default_branch,
        url: data.html_url,
      };
    } catch (error: any) {
      throw new Error(`Erro ao buscar informações do repositório: ${error.message}`);
    }
  }
}

export const githubService = new GitHubService();

