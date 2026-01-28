# 🚀 Guia de Deploy - GitHub + Vercel

## Status Atual
✅ Git inicializado
✅ Commit realizado com mensagem "Initial V1 Build"
✅ 22 arquivos commitados (3521 linhas de código)

## Comandos para Conectar ao GitHub

**IMPORTANTE**: Substitua `SEU_USUARIO` pelo seu nome de usuário do GitHub

```bash
# 1. Adicionar o repositório remoto
git remote add origin https://github.com/SEU_USUARIO/minha-landing-ai.git

# 2. Renomear a branch principal para 'main' (se necessário)
git branch -M main

# 3. Fazer push do código
git push -u origin main
```

## Link do Repositório
Após criar o repositório, ele estará disponível em:
`https://github.com/SEU_USUARIO/minha-landing-ai`

## Deploy na Vercel

### Opção 1: Via Interface Web (Recomendado)
1. Acesse: https://vercel.com/new
2. Clique em "Import Git Repository"
3. Selecione `minha-landing-ai`
4. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Clique em "Deploy"

### Opção 2: Via CLI
```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy
vercel
```

## Estrutura do Projeto
- **Framework**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Componentes**:
  - HeroSection
  - FeaturesSection
  - CtaButton

## Configurações já Prontas
- ✅ `.gitignore` configurado
- ✅ `node_modules` não será enviado
- ✅ Configuração do Vite pronta
- ✅ Tailwind CSS configurado
