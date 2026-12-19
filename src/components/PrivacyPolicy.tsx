import { useEffect } from 'react';
import { ArrowLeft, ExternalLink, ShieldCheck } from 'lucide-react';
import AccessibilityWidget from './AccessibilityWidget';
import { office, publicImage } from '../data/site';

export default function PrivacyPolicy() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Política de Privacidade | MR TELLES';
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <div className="privacy-page">
      <a className="skip-link" href="#privacy-main">Pular para o conteúdo principal</a>
      <header className="privacy-header">
        <a className="privacy-brand" href={import.meta.env.BASE_URL} aria-label="Voltar ao site MR TELLES">
          <img src={publicImage('images/Logo_Final.png')} alt="" width="48" height="48" />
          <span>
            <strong>MR TELLES</strong>
            <small>SOCIEDADE INDIVIDUAL DE ADVOCACIA</small>
          </span>
        </a>
        <a className="privacy-back-link" href={import.meta.env.BASE_URL}>
          <ArrowLeft size={16} aria-hidden="true" /> Voltar ao site
        </a>
      </header>

      <main className="privacy-content" id="privacy-main" tabIndex={-1}>
        <span className="eyebrow">TRANSPARÊNCIA E PROTEÇÃO DE DADOS</span>
        <h1>Política de Privacidade</h1>
        <p className="privacy-intro">
          Esta página explica como o site institucional da {office.legalName} trata informações
          relacionadas à navegação e ao contato iniciado voluntariamente pelo visitante.
        </p>

        <aside className="privacy-notice">
          <ShieldCheck size={21} aria-hidden="true" />
          <p>
            Este site é uma página institucional estática. Na versão entregue, não há formulário,
            cadastro, área de login, ferramenta de análise de audiência ou pixel publicitário.
          </p>
        </aside>

        <section>
          <h2>1. Quem é responsável pelo tratamento</h2>
          <p><strong>Controlador:</strong> {office.legalName}.</p>
          <p><strong>Contato para assuntos de privacidade e LGPD:</strong> <a href={`mailto:${office.privacyEmail}`}>{office.privacyEmail}</a>.</p>
          <p>
            O controlador é responsável pelas decisões sobre as finalidades e os meios do tratamento
            de dados pessoais sob sua responsabilidade. O fornecedor de hospedagem poderá atuar como
            operador em atividades de infraestrutura, conforme o contrato e a operação efetiva.
          </p>
        </section>

        <section>
          <h2>2. Quais informações podem ser tratadas</h2>
          <p>
            Ao acessar um site, informações técnicas podem ser transmitidas automaticamente pelo
            navegador e registradas pela infraestrutura de hospedagem, como endereço IP, data e hora
            do acesso, páginas solicitadas, tipo e versão do navegador, sistema operacional e registros
            necessários à segurança e ao diagnóstico de falhas.
          </p>
          <p>
            O site não oferece formulário de contato, cadastro ou envio de documentos. Os botões de
            WhatsApp apenas direcionam o visitante ao serviço externo quando ele escolhe clicar. A
            conversa e os dados enviados após esse redirecionamento são tratados no ambiente do
            WhatsApp/Meta e pelo escritório conforme o contexto do atendimento.
          </p>
        </section>

        <section>
          <h2>3. Finalidades e bases legais</h2>
          <p>As informações técnicas podem ser utilizadas, conforme a operação efetiva, para:</p>
          <ul>
            <li>entregar o conteúdo solicitado e manter o funcionamento do site;</li>
            <li>proteger a infraestrutura, prevenir abusos e investigar incidentes de segurança;</li>
            <li>diagnosticar falhas técnicas e atender obrigações legais ou regulatórias aplicáveis.</li>
          </ul>
          <p>
            O controlador deverá documentar a base legal adequada a cada tratamento. Para registros
            estritamente necessários à segurança e à operação, poderá ser avaliado o legítimo interesse,
            observados os direitos e as expectativas do titular. Quando houver obrigação legal ou
            regulatória aplicável, poderá ser utilizada a base correspondente. Não há coleta de dados
            por formulário neste site.
          </p>
        </section>

        <section>
          <h2>4. Cookies e tecnologias semelhantes</h2>
          <p>
            O código entregue não instala ferramentas próprias de analytics, pixels publicitários ou
            cookies de marketing. O provedor de hospedagem ou a infraestrutura de entrega de conteúdo
            poderá utilizar recursos técnicos estritamente necessários; essa configuração deve ser
            conferida no painel e nos documentos do fornecedor antes da publicação.
          </p>
          <p>
            Caso sejam adicionados no futuro serviços de análise, publicidade, mapas incorporados,
            vídeos ou tecnologias não essenciais, esta política deverá ser atualizada e a necessidade
            de aviso, escolha ou consentimento deverá ser reavaliada antes de ativá-los.
          </p>
        </section>

        <section>
          <h2>5. Compartilhamento e serviços externos</h2>
          <p>
            Os registros técnicos poderão ser processados pelo fornecedor de hospedagem e por
            prestadores de infraestrutura necessários para disponibilizar e proteger o site. Dados
            também poderão ser compartilhados quando houver obrigação legal, ordem válida ou necessidade
            de exercício regular de direitos.
          </p>
          <p>
            Ao clicar em um link de WhatsApp, o visitante sai do ambiente deste site e passa a utilizar
            um serviço operado pela Meta/WhatsApp, sujeito aos termos e à política de privacidade desse
            serviço. Consulte as informações disponibilizadas pelo próprio fornecedor antes de enviar
            informações pessoais ou documentos.
          </p>
          <p>
            <strong>Fornecedor de hospedagem:</strong> {office.hostingProvider}.
          </p>
          <p>
            <strong>Política do fornecedor:</strong> {office.hostingPrivacyUrl}.
          </p>
        </section>

        <section>
          <h2>6. Armazenamento e retenção</h2>
          <p>
            Os registros técnicos são mantidos pelo período necessário às finalidades indicadas e de
            acordo com as obrigações legais e as configurações do serviço de hospedagem.
          </p>
          <p><strong>Prazo informado pelo fornecedor:</strong> {office.hostingLogRetention}.</p>
          <p>
            As mensagens e os documentos eventualmente enviados pelo visitante ao escritório por canais
            externos, como WhatsApp ou e-mail, são tratados separadamente dos dados de navegação deste
            site e seguem os procedimentos de guarda e segurança aplicáveis ao atendimento jurídico.
          </p>
        </section>

        <section>
          <h2>7. Transferência internacional</h2>
          <p>
            Alguns fornecedores de infraestrutura ou serviços externos podem armazenar ou acessar dados
            a partir de outros países. Antes da publicação, o controlador deve confirmar os locais de
            tratamento e as condições contratuais dos fornecedores escolhidos, adotando as salvaguardas
            exigidas pela LGPD quando houver transferência internacional.
          </p>
        </section>

        <section>
          <h2>8. Direitos do titular</h2>
          <p>
            Nos termos da LGPD, o titular poderá solicitar, conforme aplicável, confirmação da existência
            de tratamento, acesso, correção, informação sobre compartilhamento, anonimização, bloqueio,
            eliminação, portabilidade e demais direitos previstos em lei.
          </p>
          <p>
            Para encaminhar uma solicitação, utilize o contato de privacidade informado nesta página.
            O controlador poderá solicitar informações razoáveis para confirmar a identidade do
            solicitante e responderá nos prazos legais aplicáveis.
          </p>
        </section>

        <section>
          <h2>9. Segurança</h2>
          <p>
            O site é disponibilizado como conteúdo estático e não contém banco de dados, autenticação
            ou formulário de envio. São adotadas configurações técnicas de segurança na hospedagem,
            incluindo HTTPS e cabeçalhos de proteção, conforme o suporte do provedor. Nenhum serviço
            conectado à internet pode garantir segurança absoluta.
          </p>
        </section>

        <section>
          <h2>10. Atualizações desta política</h2>
          <p>
            Esta política poderá ser atualizada quando houver mudanças no site, na hospedagem, nos
            serviços externos ou nas operações de tratamento. A data da última atualização deverá ser
            revista quando as informações pendentes forem preenchidas e a versão for aprovada pelo
            controlador.
          </p>
          <p><strong>Última revisão do modelo:</strong> 19 de dezembro de 2026.</p>
        </section>

        <div className="privacy-contact-card">
          <h2>Contato sobre privacidade</h2>
          <p>{office.legalName}</p>
          <p><a href={`mailto:${office.privacyEmail}`}>{office.privacyEmail}</a></p>
        </div>

        <p className="privacy-disclaimer">
          Esta política é um modelo inicial vinculado à implementação técnica entregue. O controlador
          deve confirmar a hospedagem, os registros, os prazos de retenção, as transferências de dados e
          as bases legais antes da publicação.
        </p>
      </main>

      <AccessibilityWidget />

      <footer className="privacy-footer">
        <span>© {new Date().getFullYear()} {office.legalName}.</span>
        <a href={import.meta.env.BASE_URL} aria-label="Voltar à página inicial"><ExternalLink size={14} aria-hidden="true" /> Site institucional</a>
      </footer>
    </div>
  );
}
