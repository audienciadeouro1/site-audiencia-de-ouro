# 🚀 Configurar Repositório GitHub para seu Site

Este guia vai te ajudar a criar um repositório no GitHub e fazer backup de todos os arquivos do seu site.

## 📋 Passo a Passo

### 1. Inicializar Repositório Git Local

Execute no terminal (na pasta do projeto):

```bash
npm run setup-github
```

Ou manualmente:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
```

### 2. Criar Repositório no GitHub

1. **Acesse:** https://github.com/new
2. **Preencha:**
   - Repository name: `audiência-de-ouro` (ou o nome que preferir)
   - Description: "Backup do meu site"
   - Escolha: Public ou Private
   - **NÃO** marque "Initialize with README" (já temos arquivos)
3. **Clique em:** "Create repository"

### 3. Conectar Repositório Local ao GitHub

Após criar o repositório, o GitHub vai mostrar comandos. Execute:

```bash
git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git
git push -u origin main
```

**Substitua:**
- `SEU-USUARIO` pelo seu usuário do GitHub
- `SEU-REPO` pelo nome do repositório que você criou

### 4. Autenticação (se necessário)

Se pedir autenticação:

**Opção 1: Personal Access Token (Recomendado)**
1. Acesse: https://github.com/settings/tokens
2. Clique em "Generate new token (classic)"
3. Dê um nome (ex: "Meu Site")
4. Selecione permissão **repo**
5. Gere e copie o token
6. Use o token como senha quando o Git pedir

**Opção 2: GitHub CLI**
```bash
gh auth login
```

## 🔄 Trabalhando com Branches e Commits

### Criar uma nova branch:
```bash
git checkout -b feature/nova-funcionalidade
```

### Fazer commit das mudanças:
```bash
git add .
git commit -m "Descrição das mudanças"
git push
```

### Voltar para branch main:
```bash
git checkout main
```

### Fazer merge de uma branch:
```bash
git checkout main
git merge feature/nova-funcionalidade
git push
```

## 🔗 Link para Autenticação OAuth (Opcional)

Se preferir usar OAuth ao invés de token:

1. **Abra o arquivo:** `scripts/github-auth.html` no navegador
2. Siga as instruções na página para criar OAuth App e autenticar

## ✅ Verificação

Após fazer push, acesse seu repositório no GitHub:
```
https://github.com/SEU-USUARIO/SEU-REPO
```

Você deve ver todos os arquivos do seu site lá!

## 🆘 Problemas Comuns

### "fatal: remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git
```

### "Permission denied"
- Verifique se o token está correto
- Certifique-se de que tem permissão no repositório

### "Repository not found"
- Verifique se o nome do repositório está correto
- Certifique-se de que o repositório existe no GitHub

---

**Pronto!** Agora todos os seus arquivos estão seguros no GitHub! 🎉

