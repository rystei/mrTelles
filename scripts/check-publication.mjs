import { readFile } from 'node:fs/promises';

const requiredFiles = [
  'src/data/site.ts',
  'src/components/PrivacyPolicy.tsx',
];

const pending = [];

for (const file of requiredFiles) {
  const content = await readFile(new URL(`../${file}`, import.meta.url), 'utf8');
  const lines = content.split(/\r?\n/);

  lines.forEach((line, index) => {
    if (line.includes('[PREENCHER:')) {
      pending.push(`${file}:${index + 1} — ${line.trim()}`);
    }
  });
}

const siteConfig = await readFile(new URL('../src/data/site.ts', import.meta.url), 'utf8');
const requiredConfirmations = [
  ['legalNameConfirmed', 'confirme a razão social oficial'],
  ['practiceAreasConfirmed', 'confirme as áreas e descrições com o escritório'],
  ['imageRightsConfirmed', 'confirme a licença/autorização de uso de todas as imagens'],
  ['privacyPolicyReviewed', 'revise a Política de Privacidade com os dados reais da hospedagem'],
  ['publicityReviewedByLawyer', 'obtenha a revisão final do advogado responsável'],
  ['whatsappConfirmed', 'confirme o WhatsApp oficial'],
];

for (const [flag, instruction] of requiredConfirmations) {
  if (new RegExp(`\\b${flag}:\\s*false\\b`).test(siteConfig)) {
    pending.push(`src/data/site.ts — ${instruction} e altere ${flag} para true.`);
  }
}

const whatsappMatch = siteConfig.match(/whatsappNumber:\s*'([^']+)'/);
if (!whatsappMatch || !/^55\d{10,11}$/.test(whatsappMatch[1])) {
  pending.push('src/data/site.ts — whatsappNumber deve conter apenas dígitos, com DDI 55 e DDD.');
}

const emailMatch = siteConfig.match(/privacyEmail:\s*'([^']+)'/);
if (emailMatch && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailMatch[1])) {
  pending.push('src/data/site.ts — informe um e-mail válido em privacyEmail.');
}

const hostingUrlMatch = siteConfig.match(/hostingPrivacyUrl:\s*'([^']+)'/);
if (hostingUrlMatch && !/^https:\/\//.test(hostingUrlMatch[1])) {
  pending.push('src/data/site.ts — hostingPrivacyUrl deve ser a URL HTTPS da política do fornecedor.');
}

if (pending.length > 0) {
  console.error('\nPUBLICAÇÃO BLOQUEADA: faltam dados institucionais.\n');
  for (const item of pending) console.error(`- ${item}`);
  console.error('\nPreencha os campos e execute novamente: npm run check:publication\n');
  process.exit(1);
}

console.log('Pré-publicação: os campos obrigatórios marcados foram preenchidos.');
console.log('Ainda confirme manualmente os itens listados em CHECKLIST-PUBLICACAO.md.');
