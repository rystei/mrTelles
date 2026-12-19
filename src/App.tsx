import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
  ShieldCheck,
  X,
} from 'lucide-react';
import AccessibilityWidget from './components/AccessibilityWidget';
import Header from './components/Header';
import SectionHeading from './components/SectionHeading';
import { office, practiceAreas, WHATSAPP_URL, publicImage } from './data/site';

type PracticeArea = (typeof practiceAreas)[number];

function App() {
  const [selectedArea, setSelectedArea] = useState<PracticeArea | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedArea) return undefined;

    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const previousOverflow = document.body.style.overflow;
    const modal = modalRef.current;

    document.body.style.overflow = 'hidden';
    modal?.querySelector<HTMLElement>('.modal-close')?.focus();

    const getFocusableElements = () => {
      if (!modal) return [];
      return Array.from(
        modal.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setSelectedArea(null);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusableElements = getFocusableElements();
      if (focusableElements.length === 0) {
        event.preventDefault();
        modal?.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (triggerRef.current?.isConnected) {
        triggerRef.current.focus();
      } else {
        previousFocus?.focus();
      }
    };
  }, [selectedArea]);

  const openArea = (area: PracticeArea, event: MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = event.currentTarget;
    setSelectedArea(area);
  };

  return (
    <>
      <div className="page-content" inert={Boolean(selectedArea)} aria-hidden={selectedArea ? true : undefined}>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo principal</a>
      <Header />

      <main id="conteudo" tabIndex={-1}>
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-image" aria-hidden="true" />
          <div className="hero-overlay" aria-hidden="true" />
          <div className="container hero-content">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.75 }}
            >
              <span className="eyebrow eyebrow-gold">MR TELLES · ADVOCACIA</span>
              <h1 id="hero-title">Orientação jurídica<br /><em>com clareza e confiança.</em></h1>
              <p>
                Atuação responsável e próxima, com atenção às particularidades de cada pessoa e de
                cada questão.
              </p>
              <div className="hero-actions">
                <a className="button button-gold" href="#atuacao">
                  Conheça nossa atuação <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a className="text-link text-link-light" href="#escritorio">
                  Conheça o escritório <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="intro section-pad" id="escritorio" aria-labelledby="about-title">
          <div className="container intro-grid">
            <div className="intro-aside">
              <span className="eyebrow">O ESCRITÓRIO</span>
              <span className="vertical-line" aria-hidden="true" />
              <span className="aside-note">MR TELLES<br />SOCIEDADE INDIVIDUAL<br />DE ADVOCACIA</span>
            </div>
            <div className="intro-copy">
              <h2 id="about-title">Direito exige conhecimento. <em>Atendimento exige atenção.</em></h2>
              <p className="lead">
                A MR TELLES Sociedade Individual de Advocacia trabalha com uma abordagem pautada
                pela responsabilidade, transparência e dedicação em cada atendimento.
              </p>
              <p>
                Nosso propósito é oferecer orientação jurídica clara, compreender cada realidade e
                conduzir as questões apresentadas com seriedade e cuidado.
              </p>
              <a className="text-link" href="#contato">
                Informações de contato <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="intro-visual">
              <img
                src={publicImage('images/banner-2.jpg')}
                alt="Ambiente institucional utilizado na apresentação do escritório"
                loading="lazy"
                width="740"
                height="880"
              />
              <div className="visual-stamp" aria-label="Ética e compromisso">
                <Scale size={28} strokeWidth={1.2} aria-hidden="true" />
                <span>ÉTICA<br />E COMPROMISSO</span>
              </div>
            </div>
          </div>
        </section>

        <section className="practice section-pad" id="atuacao" aria-labelledby="practice-title">
          <div className="container">
            <SectionHeading
              eyebrow="ÁREAS DE ATUAÇÃO"
              titleId="practice-title"
              title="Conhecimento jurídico em diferentes áreas."
              description="Atuação orientada pelas necessidades de cada caso, com análise técnica e comunicação transparente."
            />
            <div className="practice-grid">
              {practiceAreas.map((area, index) => (
                <motion.article
                  className="practice-card"
                  key={area.number}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : index * 0.08 }}
                >
                  <button
                    className="practice-image"
                    type="button"
                    onClick={(event) => openArea(area, event)}
                    aria-label={`Saiba mais sobre ${area.title}`}
                    aria-haspopup="dialog"
                  >
                    <img src={area.image} alt="" loading="lazy" width="640" height="410" />
                    <span className="image-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
                  </button>
                  <div className="practice-card-body">
                    <span className="card-number">{area.number} / 04</span>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                    <button
                      className="card-link"
                      type="button"
                      onClick={(event) => openArea(area, event)}
                      aria-haspopup="dialog"
                    >
                      Saiba mais <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="statement" aria-labelledby="statement-title">
          <div className="statement-bg" aria-hidden="true" />
          <div className="container statement-content">
            <span className="eyebrow eyebrow-gold">NOSSA FORMA DE ATUAR</span>
            <h2 id="statement-title">Seriedade em cada orientação.<br /><em>Respeito em cada relação.</em></h2>
            <p>Uma relação profissional construída com diálogo, responsabilidade e transparência.</p>
          </div>
        </section>

        <section className="values section-pad" aria-labelledby="values-title">
          <div className="container values-grid">
            <div>
              <SectionHeading
                eyebrow="NOSSO COMPROMISSO"
                titleId="values-title"
                title="Uma atuação guiada por princípios."
                description="Mais do que apresentar caminhos jurídicos, buscamos construir uma relação profissional baseada na confiança e na informação."
              />
            </div>
            <div className="value-list">
              <article>
                <span><ShieldCheck size={22} aria-hidden="true" /></span>
                <div><h3>Ética profissional</h3><p>Atuação alinhada aos deveres e princípios que orientam a advocacia.</p></div>
              </article>
              <article>
                <span><MessageCircle size={22} aria-hidden="true" /></span>
                <div><h3>Comunicação clara</h3><p>Informações apresentadas de forma objetiva para apoiar a compreensão de cada etapa.</p></div>
              </article>
              <article>
                <span><Scale size={22} aria-hidden="true" /></span>
                <div><h3>Análise responsável</h3><p>Atenção às particularidades e aos aspectos jurídicos de cada situação.</p></div>
              </article>
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contato" aria-labelledby="contact-title">
          <div className="container contact-grid">
            <div className="contact-copy">
              <span className="eyebrow eyebrow-gold">CONTATO</span>
              <h2 id="contact-title">Informações<br /><em>sobre o escritório.</em></h2>
              <p>
                Para informações institucionais e sobre os canais de atendimento, utilize os meios
                de contato abaixo.
              </p>
              <a className="button button-gold" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                WhatsApp do escritório <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="contact-details">
              <div>
                <span className="contact-icon"><Phone size={19} aria-hidden="true" /></span>
                <section><small>TELEFONE / WHATSAPP</small><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{office.whatsappDisplay}</a></section>
              </div>
              <div>
                <span className="contact-icon"><Clock3 size={19} aria-hidden="true" /></span>
                <section><small>ATENDIMENTO</small><p>Consulte a disponibilidade<br />diretamente com o escritório.</p></section>
              </div>
              <div>
                <span className="contact-icon"><MapPin size={19} aria-hidden="true" /></span>
                <section><small>LOCALIZAÇÃO</small><p>Entre em contato para informações<br />sobre endereço e atendimento.</p></section>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <a className="footer-brand" href="#inicio">
            <img
            src={publicImage('images/Logo_Final.png')}
            alt="MR Telles Sociedade Individual de Advocacia"
            width="58"
            height="58"
          />  
            <span><strong>MR TELLES</strong><small>SOCIEDADE INDIVIDUAL DE ADVOCACIA</small></span>
          </a>
          <p>Atuação jurídica com responsabilidade,<br />clareza e atenção.</p>
          <a className="footer-top" href="#inicio">Voltar ao topo ↑</a>
        </div>
        <div className="container footer-professional-identification">
          <p><strong>{office.legalName}</strong></p>
          <p>Registro da sociedade na OAB/PR: {office.societyOabRegistration}</p>
          <p>Advogado responsável: {office.responsibleLawyerName} — OAB/PR {office.responsibleLawyerOab}</p>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} {office.legalName}.</span>
          <a href={`${import.meta.env.BASE_URL}politica-de-privacidade/`}>
            Política de Privacidade
          </a>
          <span>Conteúdo institucional. Consulte o escritório para informações.</span>
        </div>
      </footer>

      <AccessibilityWidget />

      <a
        className="whatsapp-float"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp do escritório em nova aba"
      >
        <MessageCircle size={23} aria-hidden="true" />
      </a>
      </div>

      <AnimatePresence>
        {selectedArea && (
          <motion.div
            className="modal-backdrop"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedArea(null);
            }}
          >
            <motion.div
              ref={modalRef}
              className="area-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="area-modal-title"
              aria-describedby="area-modal-description"
              tabIndex={-1}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              onMouseDown={(event) => event.stopPropagation()}
            >
              <button
                className="modal-close"
                type="button"
                onClick={() => setSelectedArea(null)}
                aria-label="Fechar detalhes da área de atuação"
              >
                <X size={20} aria-hidden="true" />
              </button>
              <span className="eyebrow">ÁREA DE ATUAÇÃO · {selectedArea.number}</span>
              <h2 id="area-modal-title">{selectedArea.title}</h2>
              <p id="area-modal-description">{selectedArea.detail}</p>
              <a className="button button-dark" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Contato do escritório <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
