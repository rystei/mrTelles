# Checklist de publicação — MR TELLES

Este projeto é uma aplicação estática React + Vite. Não há backend, banco de dados, autenticação ou formulário de envio nesta versão.

## 1. Informações que você precisa inserir no código

Abra `src/data/site.ts`. Todos os dados institucionais editáveis estão centralizados no objeto `office`.

| Campo | O que inserir | Onde aparece |
|---|---|---|
| `legalName` | Confirme e, se necessário, ajuste a razão social exatamente como consta no registro da sociedade e nos documentos oficiais. | Rodapé e Política de Privacidade |
| `societyOabRegistration` | Número de registro da sociedade na OAB/PR. | Rodapé |
| `responsibleLawyerName` | Nome completo do advogado responsável. | Rodapé |
| `responsibleLawyerOab` | Número de inscrição individual do advogado na OAB/PR. | Rodapé |
| `privacyEmail` | E-mail oficial, monitorado, para solicitações de privacidade/LGPD. | Política de Privacidade |
| `hostingProvider` | Nome da empresa que hospedará o site. | Política de Privacidade |
| `hostingPrivacyUrl` | URL da política de privacidade do fornecedor de hospedagem. | Política de Privacidade |
| `hostingLogRetention` | Prazo de retenção dos registros técnicos informado pelo fornecedor. Não chute esse prazo: confirme no contrato/documentação. | Política de Privacidade |
| `whatsappNumber` e `whatsappDisplay` | Número oficial, com DDI e DDD no campo numérico. O valor atual foi herdado do site enviado e ainda precisa ser confirmado. | Botões e seção de contato |
| `whatsappConfirmed` | Altere para `true` somente depois de confirmar o número com o escritório. | Verificação pré-publicação |

O comando `npm run check:publication` aponta os valores que ainda contêm `[PREENCHER: ...]` e impede a etapa `npm run release` enquanto não forem substituídos.

## 2. Itens que não podem ser confirmados apenas pelo código

Antes de publicar, o advogado responsável deve validar:

- A razão social, o número de registro da sociedade e os dados individuais de inscrição na OAB/PR.
- Se as áreas e descrições correspondem à atuação efetiva do escritório e se não há título/especialidade divulgado sem comprovação.
- Se a identidade visual, as fotografias e demais imagens têm autorização/licença de uso.
- Se o número de WhatsApp e as informações de atendimento estão corretos.
- Se a Política de Privacidade corresponde ao fornecedor, logs, cookies, transferências e demais operações reais.
- Se o conteúdo final está de acordo com o Estatuto da Advocacia, Código de Ética e Disciplina e Provimento CFOAB 205/2021. O código não substitui aprovação do advogado nem análise da OAB.

## 3. Política de Privacidade

A página é acessada em `/politica-de-privacidade/`. Seu conteúdo está em `src/components/PrivacyPolicy.tsx` e utiliza os dados configurados em `src/data/site.ts`.

A página descreve a versão técnica atual: site estático, sem formulário, conta, login, banco de dados, analytics ou pixel publicitário. Ela também informa que a hospedagem pode registrar dados técnicos e que o WhatsApp é um serviço externo acessado por escolha do visitante.

**Não publique com campos pendentes.** Confirme com a hospedagem as informações sobre registros, retenção, cookies técnicos, operadores e eventual tratamento/transferência internacional. Caso adicione Analytics, Meta Pixel, mapas, vídeos incorporados, formulários ou outros serviços, atualize a política e reavalie cookies/consentimento antes de ativá-los.

## 4. Acessibilidade incluída

- Link para pular diretamente ao conteúdo principal.
- Foco de teclado visível.
- Menu de navegação com atributos de estado e controles acessíveis.
- Modal de áreas com fechamento por `Esc`, contenção de foco, descrição acessível e restauração do foco ao botão de origem.
- Respeito à preferência de movimento reduzido do sistema.
- Ferramenta visível de acessibilidade com aumento/redução de fonte e alto contraste.
- Símbolo de acessibilidade visível no controle flutuante.
- Cores de texto ajustadas para contraste mais alto.

Os recursos implementados não equivalem a uma certificação WCAG. Faça testes manuais com teclado e leitor de tela e, antes de declarar conformidade, use ferramentas de avaliação como axe ou Lighthouse e valide os fluxos reais.

## 5. Segurança e hospedagem estática

O arquivo `public/_headers` é copiado pelo Vite para `dist/_headers` e contém cabeçalhos de segurança, incluindo CSP, proteção contra enquadramento, referrer policy, permissions policy e HSTS. É compatível com a convenção de `_headers` de Cloudflare Pages e Netlify.

- Habilite HTTPS e redirecionamento HTTP → HTTPS no provedor.
- O HSTS incluído deve ser servido somente quando o domínio estiver efetivamente disponível por HTTPS.
- Em hospedagem que não suporte `_headers`, replique os cabeçalhos nas configurações do servidor/CDN.
- A política CSP permite scripts apenas da própria origem. Se adicionar serviços externos, revise a CSP de forma restritiva, sem liberar domínios indiscriminadamente.
- `public/_redirects` mantém o caminho da Política de Privacidade funcionando no roteamento estático tipo SPA, especialmente em Netlify/Cloudflare Pages.

## 6. Gerar e publicar

Requisitos: Node.js 22 e npm.

```bash
npm ci
npm run dev
```

Para a publicação:

```bash
npm run check:publication
npm run release
```

O diretório final será `dist/`. Envie **o conteúdo de `dist/`** para a hospedagem estática, não o diretório do código-fonte.

Configuração sugerida em Cloudflare Pages/Netlify:

- Build command: `npm run release`
- Build output directory: `dist`
- Node.js: 22

O arquivo `dist/_headers` e `dist/_redirects` deve permanecer na raiz publicada.
