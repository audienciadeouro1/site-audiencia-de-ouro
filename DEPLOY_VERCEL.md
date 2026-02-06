# 🚀 Deploy na Vercel - Guia Completo

Este guia vai te ajudar a hospedar seu site na Vercel de forma rápida e fácil.

## 📋 Método 1: Conectar Repositório GitHub (Recomendado)

### Passo 1: Acessar Vercel

1. Acesse: https://vercel.com
2. Clique em **"Sign Up"** ou **"Log In"**
3. Faça login com sua conta GitHub (recomendado)

### Passo 2: Importar Projeto

1. No dashboard da Vercel, clique em **"Add New..."** → **"Project"**
2. Clique em **"Import Git Repository"**
3. Selecione o repositório: `audienciadeouro1/site-audiencia-de-ouro`
4. Clique em **"Import"**

### Passo 3: Configurar Projeto

A Vercel detecta automaticamente que é um projeto Vite. As configurações já estão prontas:

- **Framework Preset:** Vite (detectado automaticamente)
- **Build Command:** `npm run build` (já configurado)
- **Output Directory:** `dist` (já configurado)
- **Install Command:** `npm install` (já configurado)

### Passo 4: Deploy

1. Clique em **"Deploy"**
2. Aguarde o build (geralmente 1-2 minutos)
3. Pronto! Seu site estará online! 🎉

### Passo 5: Acessar seu Site

Após o deploy, você receberá uma URL como:
- `https://site-audiencia-de-ouro.vercel.app`
- Ou um domínio personalizado se configurar

## 📋 Método 2: Via CLI do Vercel

### Passo 1: Instalar Vercel CLI

```bash
npm install -g vercel
```

### Passo 2: Fazer Login

```bash
vercel login
```

### Passo 3: Deploy

Na pasta do projeto, execute:

```bash
vercel
```

Siga as instruções:
- **Set up and deploy?** → Y
- **Which scope?** → Selecione sua conta
- **Link to existing project?** → N (primeira vez)
- **What's your project's name?** → `site-audiencia-de-ouro` (ou o nome que preferir)
- **In which directory is your code located?** → `./` (pressione Enter)

### Passo 4: Deploy em Produção

Para fazer deploy em produção (com domínio customizado):

```bash
vercel --prod
```

## 🔄 Atualizações Automáticas

Com o método 1 (GitHub), toda vez que você fizer push para o repositório:

```bash
git add .
git commit -m "Atualização do site"
git push
```

A Vercel **automaticamente** fará um novo deploy! 🚀

## 🌐 Domínio Personalizado

### Adicionar Domínio Próprio:

1. No dashboard da Vercel, vá em **Settings** → **Domains**
2. Clique em **"Add Domain"**
3. Digite seu domínio (ex: `meusite.com`)
4. Siga as instruções para configurar DNS

## ⚙️ Variáveis de Ambiente

Se precisar de variáveis de ambiente (como API keys):

1. No dashboard da Vercel, vá em **Settings** → **Environment Variables**
2. Adicione suas variáveis:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** `sua-chave-aqui`
3. Clique em **"Save"**
4. Faça um novo deploy

## 📊 Monitoramento

A Vercel oferece:
- ✅ Analytics de performance
- ✅ Logs de build e runtime
- ✅ Preview deployments (para cada PR)
- ✅ Rollback para versões anteriores

## 🆘 Problemas Comuns

### Build Falha:
- Verifique os logs no dashboard da Vercel
- Certifique-se de que `npm run build` funciona localmente
- Verifique se todas as dependências estão no `package.json`

### Página 404:
- Verifique se o arquivo `vercel.json` está na raiz do projeto
- Certifique-se de que o `outputDirectory` está correto (`dist`)

### Imagens não aparecem:
- Verifique se os caminhos das imagens estão corretos
- Certifique-se de que as imagens estão na pasta `public/`

## 🔗 Links Úteis

- **Vercel Dashboard:** https://vercel.com/dashboard
- **Documentação Vercel:** https://vercel.com/docs
- **Documentação Vite + Vercel:** https://vercel.com/docs/frameworks/vite

---

**Pronto!** Seu site estará online em minutos! 🎉




