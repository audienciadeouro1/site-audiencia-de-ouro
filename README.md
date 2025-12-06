<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1szALmjn3nl2ugM55U1tHYk0YOpkGoZlT

## Run Locally

### Instalação do Node.js (Windows)

**Prerequisites:** Node.js (versão 18 ou superior)

Se você ainda não tem o Node.js instalado:

1. **Baixe o Node.js:**
   - Acesse: https://nodejs.org/
   - Baixe a versão LTS (Long Term Support)
   - Execute o instalador e siga as instruções
   - Certifique-se de marcar a opção "Add to PATH" durante a instalação

2. **Verifique a instalação:**
   Abra um novo terminal PowerShell e execute:
   ```powershell
   node --version
   npm --version
   ```

### Configuração do Projeto

1. **Instale as dependências:**
   ```powershell
   npm install
   ```

2. **Configure a chave da API (se necessário):**
   Crie um arquivo `.env.local` na raiz do projeto e adicione:
   ```
   GEMINI_API_KEY=sua_chave_aqui
   ```

3. **Execute o app:**
   ```powershell
   npm run dev
   ```

O app estará disponível em `http://localhost:5173` (ou outra porta se 5173 estiver em uso).

## Gemini CLI

A CLI do Gemini foi instalada globalmente no sistema.

### Autenticação no Gemini CLI

Para autenticar e usar a CLI do Gemini:

1. **Execute o comando de autenticação:**
   ```powershell
   & "$env:APPDATA\npm\gemini.cmd" auth login
   ```
   
   Ou se o PATH estiver configurado:
   ```powershell
   gemini auth login
   ```

2. **Siga o processo de autenticação:**
   - Uma janela do navegador será aberta automaticamente
   - Ou você receberá um link para autenticação
   - Faça login com sua conta do Google
   - Selecione a opção "Sign in with Google" para acessar a camada gratuita

3. **Documentação oficial:**
   - Guia completo de autenticação: https://geminicli.com/docs/get-started/authentication/
   - Documentação geral: https://geminicli.com/docs/get-started/

**Nota:** Com a autenticação do Google, você terá acesso gratuito ao Gemini 2.5 Pro com:
- Janela de contexto de 1 milhão de tokens
- 60 solicitações por minuto
- 1.000 solicitações por dia
