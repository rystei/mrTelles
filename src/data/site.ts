/**
 * DADOS INSTITUCIONAIS — revise os campos marcados antes de publicar.
 * Não coloque senhas, tokens ou outros segredos neste arquivo: ele é enviado ao navegador.
 */
export const office = {
  /** Confirme se esta é exatamente a razão social registrada na OAB e no CNPJ. */
  legalName: 'MR TELLES Sociedade Individual de Advocacia',
  displayName: 'MR TELLES',

  // Travas de publicação: altere para true apenas após executar as conferências do checklist.
  legalNameConfirmed: false,
  practiceAreasConfirmed: false,
  imageRightsConfirmed: false,
  privacyPolicyReviewed: false,
  publicityReviewedByLawyer: false,

  // PREENCHER com o número de registro da sociedade na OAB/PR.
  societyOabRegistration: '[PREENCHER: número de registro da sociedade na OAB/PR]',

  // PREENCHER com o nome completo do advogado responsável.
  responsibleLawyerName: '[PREENCHER: nome completo do advogado responsável]',

  // PREENCHER com o número de inscrição individual do advogado na OAB/PR.
  responsibleLawyerOab: '[PREENCHER: número de inscrição individual OAB/PR]',

  // PREENCHER com um e-mail monitorado para solicitações de privacidade/LGPD.
  privacyEmail: '[PREENCHER: e-mail oficial para privacidade e LGPD]',

  // PREENCHER depois de escolher a hospedagem e verificar seu contrato/política.
  hostingProvider: '[PREENCHER: empresa de hospedagem do site]',
  hostingPrivacyUrl: '[PREENCHER: URL da política de privacidade da hospedagem]',
  hostingLogRetention: '[PREENCHER: prazo de retenção dos registros técnicos informado pela hospedagem]',

  // CONFIRMAR com o escritório que este número é o WhatsApp oficial antes de publicar.
  whatsappNumber: '5543988355501',
  whatsappDisplay: '(43) 98835-5501',
  // Altere para true somente depois de confirmar o número oficial com o escritório.
  whatsappConfirmed: false,
} as const;

export const publicImage = (path: string) =>
  `${import.meta.env.BASE_URL}${path}`;

export const practiceAreas = [
  {
    number: '01',
    title: 'Direito Civil',
    image: publicImage('images/divorcio.jpg'),
    description:
      'Atuação em questões contratuais, patrimoniais e de responsabilidade civil, com análise das particularidades de cada situação.',
    detail:
      'Atuação em questões envolvendo contratos, obrigações, direitos patrimoniais, indenizações e responsabilidade civil. Cada demanda é analisada individualmente, considerando suas particularidades e os caminhos jurídicos cabíveis.',
  },
  {
    number: '02',
    title: 'Direito Previdenciário',
    image: publicImage('images/aposentadoria.jpg'),
    description:
      'Orientação jurídica em requerimentos, revisões e questões relacionadas aos benefícios previdenciários.',
    detail:
      'Atuação em questões relacionadas a requerimentos e revisões de benefícios previdenciários, aposentadorias, pensões e benefícios por incapacidade. A análise considera a documentação apresentada, os requisitos legais e as medidas administrativas ou judiciais cabíveis.',
  },
  {
    number: '03',
    title: 'Direito de Família',
    image: publicImage('images/familia.jpg'),
    description:
      'Atuação em questões familiares, com atendimento individualizado, discrição e respeito às particularidades de cada caso.',
    detail:
      'Atuação em questões envolvendo divórcio, guarda de filhos, regulamentação de convivência, pensão alimentícia, partilha de bens e outros temas de Direito de Família. Cada situação é tratada com atenção aos direitos e interesses envolvidos.',
  },
  {
    number: '04',
    title: 'Direito Trabalhista',
    image: publicImage('images/trabalhista.jpg'),
    description:
      'Orientação jurídica em questões relacionadas aos direitos e deveres nas relações de trabalho.',
    detail:
      'Atuação em questões relacionadas às relações de trabalho, incluindo verbas rescisórias, horas extras, reconhecimento de vínculo empregatício, férias, FGTS e encerramento do contrato de trabalho. A análise de cada situação orienta a identificação das medidas juridicamente cabíveis.',
  },
] as const;

export const WHATSAPP_URL = `https://wa.me/${office.whatsappNumber}?text=${encodeURIComponent(
  'Olá! Gostaria de obter informações institucionais sobre o escritório MR TELLES.',
)}`;
