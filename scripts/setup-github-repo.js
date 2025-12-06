import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('🚀 Configurando repositório Git e GitHub...\n');

// Verificar se já é um repositório Git
const gitDir = path.join(rootDir, '.git');
const isGitRepo = fs.existsSync(gitDir);

if (!isGitRepo) {
  console.log('📦 Inicializando repositório Git...');
  try {
    execSync('git init', { cwd: rootDir, stdio: 'inherit' });
    console.log('✅ Repositório Git inicializado!\n');
  } catch (error) {
    console.error('❌ Erro ao inicializar Git:', error.message);
    process.exit(1);
  }
} else {
  console.log('ℹ️  Repositório Git já existe.\n');
}

// Verificar se já tem remote
try {
  const remotes = execSync('git remote -v', { cwd: rootDir, encoding: 'utf-8' });
  if (remotes.trim()) {
    console.log('📡 Remotes existentes:');
    console.log(remotes);
    console.log('\n');
  }
} catch (error) {
  // Sem remotes ainda
}

// Criar .gitignore se não existir
const gitignorePath = path.join(rootDir, '.gitignore');
if (!fs.existsSync(gitignorePath)) {
  const gitignoreContent = `# Dependencies
node_modules/
.pnp
.pnp.js

# Testing
coverage/

# Production
dist/
build/

# Misc
.DS_Store
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Editor
.vscode/
.idea/
*.swp
*.swo
*~

# OS
Thumbs.db

# Config
.github-backup-config.json
`;
  fs.writeFileSync(gitignorePath, gitignoreContent);
  console.log('✅ Arquivo .gitignore criado!\n');
}

// Verificar se há arquivos para commitar
try {
  const status = execSync('git status --porcelain', { cwd: rootDir, encoding: 'utf-8' });
  if (status.trim()) {
    console.log('📝 Arquivos não commitados encontrados.');
    console.log('💡 Execute os seguintes comandos:');
    console.log('   1. git add .');
    console.log('   2. git commit -m "Initial commit"');
    console.log('   3. git branch -M main');
    console.log('   4. git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git');
    console.log('   5. git push -u origin main\n');
  } else {
    console.log('✅ Nenhum arquivo pendente para commit.\n');
  }
} catch (error) {
  console.error('❌ Erro ao verificar status:', error.message);
}

console.log('✨ Configuração concluída!');
console.log('\n📋 Próximos passos:');
console.log('1. Crie um repositório no GitHub (https://github.com/new)');
console.log('2. Execute: git add .');
console.log('3. Execute: git commit -m "Initial commit"');
console.log('4. Execute: git branch -M main');
console.log('5. Execute: git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git');
console.log('6. Execute: git push -u origin main\n');

