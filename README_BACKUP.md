# 💾 Sistema de Backup no GitHub

Este sistema permite fazer backup automático de todos os arquivos do seu site no GitHub, para que você não perca nada!

## 🚀 Como Usar

### 1. Configure o GitHub

1. **Crie um Personal Access Token:**
   - Acesse: https://github.com/settings/tokens
   - Clique em "Generate new token (classic)"
   - Dê um nome (ex: "Backup Site")
   - Selecione a permissão **repo** (acesso completo aos repositórios)
   - Clique em "Generate token"
   - **Copie o token** (você só verá uma vez!)

2. **Configure no Site:**
   - Clique no botão flutuante **"Backup"** (canto inferior direito)
   - Clique no ícone de configurações
   - Preencha:
     - **Token**: Cole o token que você copiou
     - **Owner**: Seu usuário do GitHub (ex: `seu-usuario`)
     - **Repo**: Nome do repositório onde quer salvar (ex: `audiencia-de-ouro`)
   - Clique em "Salvar Configuração"

### 2. Fazer Backup

1. **Baixar arquivo de configuração:**
   - No painel de backup, clique em "Baixar Configuração"
   - Isso baixará um arquivo `.github-backup-config.json`

2. **Colocar na raiz do projeto:**
   - Coloque o arquivo `.github-backup-config.json` na raiz do projeto (mesma pasta do `package.json`)

3. **Executar o backup:**
   - Abra o terminal na pasta do projeto
   - Execute: `npm run backup`
   - Aguarde o backup ser concluído

## 📦 O que será salvo?

O backup salva automaticamente:
- ✅ Todos os arquivos principais (App.tsx, index.tsx, index.html, etc.)
- ✅ Todos os componentes React na pasta `components/`
- ✅ Todos os serviços na pasta `services/`
- ✅ Arquivos de configuração (package.json, vite.config.ts, tsconfig.json, etc.)
- ✅ Arquivos públicos na pasta `public/`
- ✅ README.md e outros arquivos importantes

## ⚠️ Importante

- O arquivo `.github-backup-config.json` contém seu token do GitHub
- **NÃO** commite este arquivo no Git (já está no .gitignore)
- Mantenha seu token seguro e não compartilhe

## 🔄 Fazer Backup Regularmente

Recomendamos fazer backup sempre que:
- Fizer alterações importantes no site
- Adicionar novos componentes
- Modificar configurações
- Antes de fazer grandes mudanças

## 🆘 Problemas?

### Erro: "Token inválido"
- Verifique se o token está correto
- Certifique-se de que o token tem permissão **repo**

### Erro: "Repositório não encontrado"
- Verifique se o nome do repositório está correto
- Certifique-se de que o repositório existe no GitHub
- Verifique se você tem acesso ao repositório

### Erro: "Arquivo de configuração não encontrado"
- Certifique-se de que o arquivo `.github-backup-config.json` está na raiz do projeto
- Verifique se o nome do arquivo está correto (começa com ponto)

---

**Pronto!** Agora seus arquivos estão seguros no GitHub! 🎉

