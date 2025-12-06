#!/bin/bash

# Script para configurar repositório Git e conectar ao GitHub

echo "🚀 Configurando repositório Git e GitHub..."
echo ""

# Verificar se Git está instalado
if ! command -v git &> /dev/null; then
    echo "❌ Git não está instalado. Por favor, instale o Git primeiro."
    exit 1
fi

# Verificar se já é um repositório Git
if [ -d ".git" ]; then
    echo "ℹ️  Repositório Git já existe."
else
    echo "📦 Inicializando repositório Git..."
    git init
    echo "✅ Repositório Git inicializado!"
fi

echo ""

# Verificar remotes existentes
REMOTES=$(git remote -v 2>/dev/null)
if [ ! -z "$REMOTES" ]; then
    echo "📡 Remotes existentes:"
    echo "$REMOTES"
    echo ""
fi

# Criar .gitignore se não existir
if [ ! -f ".gitignore" ]; then
    echo "📝 Criando .gitignore..."
    cat > .gitignore << 'EOF'
# Dependencies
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
EOF
    echo "✅ Arquivo .gitignore criado!"
    echo ""
fi

# Verificar arquivos não commitados
STATUS=$(git status --porcelain 2>/dev/null)
if [ ! -z "$STATUS" ]; then
    echo "📝 Arquivos não commitados encontrados."
    echo ""
    echo "💡 Execute os seguintes comandos:"
    echo "   1. git add ."
    echo "   2. git commit -m \"Initial commit\""
    echo "   3. git branch -M main"
    echo "   4. git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git"
    echo "   5. git push -u origin main"
    echo ""
else
    echo "✅ Nenhum arquivo pendente para commit."
    echo ""
fi

echo "✨ Configuração concluída!"
echo ""
echo "📋 Próximos passos:"
echo "1. Crie um repositório no GitHub: https://github.com/new"
echo "2. Execute: git add ."
echo "3. Execute: git commit -m \"Initial commit\""
echo "4. Execute: git branch -M main"
echo "5. Execute: git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git"
echo "6. Execute: git push -u origin main"
echo ""

