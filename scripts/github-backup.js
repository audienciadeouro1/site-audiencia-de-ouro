import { Octokit } from '@octokit/rest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Carregar configuração
const configPath = path.join(rootDir, '.github-backup-config.json');

if (!fs.existsSync(configPath)) {
  console.error('❌ Arquivo de configuração não encontrado!');
  console.log('Crie o arquivo .github-backup-config.json na raiz do projeto com:');
  console.log(JSON.stringify({
    token: 'seu-token-github',
    owner: 'seu-usuario',
    repo: 'nome-do-repositorio'
  }, null, 2));
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));

if (!config.token || !config.owner || !config.repo) {
  console.error('❌ Configuração incompleta! Preencha token, owner e repo.');
  process.exit(1);
}

const octokit = new Octokit({ auth: config.token });

// Arquivos para fazer backup (ignorar node_modules, dist, etc.)
const filesToBackup = [
  'App.tsx',
  'index.tsx',
  'index.html',
  'package.json',
  'package-lock.json',
  'vite.config.ts',
  'tsconfig.json',
  'README.md',
  'metadata.json',
];

// Pastas para incluir
const foldersToBackup = [
  'components',
  'services',
  'public',
];

// Função para ler arquivo
function readFile(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf-8');
  } catch (e) {
    return null;
  }
}

// Função para listar arquivos recursivamente
function listFiles(dir, baseDir = rootDir) {
  const files = [];
  const items = fs.readdirSync(dir, { withFileTypes: true });

  for (const item of items) {
    const fullPath = path.join(dir, item.name);
    const relativePath = path.relative(baseDir, fullPath);

    // Ignorar
    if (
      item.name.startsWith('.') ||
      item.name === 'node_modules' ||
      item.name === 'dist' ||
      item.name === '.git' ||
      item.name === 'scripts'
    ) {
      continue;
    }

    if (item.isDirectory()) {
      files.push(...listFiles(fullPath, baseDir));
    } else if (item.isFile()) {
      files.push(relativePath);
    }
  }

  return files;
}

async function createBackup() {
  console.log('🔄 Iniciando backup...\n');

  try {
    // Obter SHA do último commit da branch main
    const { data: refData } = await octokit.git.getRef({
      owner: config.owner,
      repo: config.repo,
      ref: 'heads/main',
    });

    const baseSha = refData.object.sha;

    // Obter commit atual
    const { data: commitData } = await octokit.git.getCommit({
      owner: config.owner,
      repo: config.repo,
      commit_sha: baseSha,
    });

    // Obter tree atual
    const { data: treeData } = await octokit.git.getTree({
      owner: config.owner,
      repo: config.repo,
      tree_sha: commitData.tree.sha,
      recursive: 'true',
    });

    // Coletar todos os arquivos
    const allFiles = [...filesToBackup];
    
    for (const folder of foldersToBackup) {
      const folderPath = path.join(rootDir, folder);
      if (fs.existsSync(folderPath)) {
        allFiles.push(...listFiles(folderPath));
      }
    }

    console.log(`📦 Encontrados ${allFiles.length} arquivos para backup\n`);

    // Criar blobs e tree
    const tree = [];
    const existingPaths = new Set();

    for (const filePath of allFiles) {
      const fullPath = path.join(rootDir, filePath);
      if (!fs.existsSync(fullPath)) continue;

      const content = readFile(fullPath);
      if (!content) continue;

      const contentBase64 = Buffer.from(content).toString('base64');

      try {
        const { data: blobData } = await octokit.git.createBlob({
          owner: config.owner,
          repo: config.repo,
          content: contentBase64,
          encoding: 'base64',
        });

        tree.push({
          path: filePath.replace(/\\/g, '/'), // Normalizar caminhos
          mode: '100644',
          type: 'blob',
          sha: blobData.sha,
        });

        existingPaths.add(filePath);
        console.log(`✓ ${filePath}`);
      } catch (e) {
        console.error(`✗ Erro ao processar ${filePath}:`, e.message);
      }
    }

    // Manter arquivos existentes que não foram modificados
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
    const { data: newTreeData } = await octokit.git.createTree({
      owner: config.owner,
      repo: config.repo,
      base_tree: commitData.tree.sha,
      tree,
    });

    // Criar commit
    const commitMessage = `Backup automático - ${new Date().toLocaleString('pt-BR')}`;
    const { data: newCommit } = await octokit.git.createCommit({
      owner: config.owner,
      repo: config.repo,
      message: commitMessage,
      tree: newTreeData.sha,
      parents: [baseSha],
    });

    // Atualizar referência
    await octokit.git.updateRef({
      owner: config.owner,
      repo: config.repo,
      ref: 'heads/main',
      sha: newCommit.sha,
    });

    console.log(`\n✅ Backup realizado com sucesso!`);
    console.log(`📝 Commit: ${newCommit.sha.substring(0, 7)}`);
    console.log(`💬 Mensagem: ${commitMessage}`);
    console.log(`🔗 Ver em: https://github.com/${config.owner}/${config.repo}/commit/${newCommit.sha}`);

  } catch (error) {
    console.error('\n❌ Erro ao fazer backup:', error.message);
    if (error.status === 401) {
      console.error('Token inválido ou sem permissões!');
    } else if (error.status === 404) {
      console.error('Repositório não encontrado! Verifique owner e repo.');
    }
    process.exit(1);
  }
}

createBackup();

