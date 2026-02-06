# Pasta de Imagens

Esta é a pasta onde você deve colocar todas as imagens do site.

## Como usar:

1. **Coloque sua logo aqui:**
   - Nome do arquivo: `logo.png` (ou `logo.jpg`, `logo.svg`, etc.)
   - O arquivo será acessado como `/images/audiencia-de-ouro-logo.png` no código

2. **Formato recomendado:**
   - PNG com fundo transparente (para logo)
   - JPG para fotos
   - SVG para ícones vetoriais

3. **Tamanho recomendado para logo:**
   - Largura: ~180px a 240px
   - Altura: proporcional
   - Resolução: 2x para telas retina (ex: 360x120px para uma logo de 180x60px)

## Exemplo de uso no código:

```tsx
<img src="/images/audiencia-de-ouro-logo.png" alt="Logo" />
```

**Nota:** No Vite, arquivos na pasta `public` são servidos diretamente na raiz do site, então:
- `public/images/audiencia-de-ouro-logo.png` → acessado como `/images/audiencia-de-ouro-logo.png`
- `public/favicon.ico` → acessado como `/favicon.ico`






