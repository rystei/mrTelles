# MR TELLES — site institucional

Frontend institucional estático em React, TypeScript e Vite. Esta versão não contém backend, banco de dados, autenticação nem formulário de envio.

## Requisitos

- Node.js 22
- npm

## Desenvolvimento local

```bash
npm ci
npm run dev
```

Abra o endereço informado pelo Vite, normalmente `http://localhost:5173`.

## Verificação e build de publicação

```bash
npm run check:publication
npm run release
```

O build será gerado em `dist/`. Publique o conteúdo de `dist/` na hospedagem estática.

## Dados pendentes

Edite `src/data/site.ts`. Os campos ainda não preenchidos estão marcados com `[PREENCHER: ...]`. O verificador `npm run check:publication` não permite o release enquanto esses marcadores existirem ou enquanto o WhatsApp não estiver confirmado.

Consulte `CHECKLIST-PUBLICACAO.md` para ver a localização dos campos, validações do escritório e instruções de hospedagem.

## Páginas e arquivos

- Página inicial: `src/App.tsx`
- Política de Privacidade: `src/components/PrivacyPolicy.tsx`
- Dados institucionais: `src/data/site.ts`
- Acessibilidade: `src/components/AccessibilityWidget.tsx` e `src/styles/global.css`
- Cabeçalhos de segurança: `public/_headers`
- Regras de fallback/rotas estáticas: `public/_redirects`
- Imagens e ícones: `public/`

## Hospedagem

A configuração de `_headers` e `_redirects` segue a convenção de Cloudflare Pages e Netlify. Em outro provedor, configure os cabeçalhos de segurança e fallback de rotas equivalentes no painel ou no servidor. Habilite HTTPS e redirecionamento HTTP para HTTPS.

## Backend futuro

Quando o backend ASP.NET Core Web API for desenvolvido, crie módulos de acesso à API em `src/services/`, centralize a URL base em variáveis `VITE_API_BASE_URL` e defina contratos TypeScript em `src/types/`. Nunca coloque senhas, tokens ou segredos em variáveis `VITE_*`: elas ficam disponíveis no bundle do navegador.
# mrTelles
