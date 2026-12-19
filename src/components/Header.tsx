import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { publicImage } from '../data/site';

const links = [
  { label: 'Início', href: '#inicio' },
  { label: 'O escritório', href: '#escritorio' },
  { label: 'Atuação', href: '#atuacao' },
  { label: 'Contato', href: '#contato' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        menuToggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner container">
        <a className="brand" href="#inicio" aria-label="MR TELLES — início" onClick={close}>
          <img src={publicImage('images/Logo_Final.png')} alt="" width="54" height="54" />
          
          <span>
            <strong>MR TELLES</strong>
            <small>SOCIEDADE INDIVIDUAL DE ADVOCACIA</small>
          </span>
        </a>

        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          aria-expanded={open}
          aria-controls="main-navigation"
        >
          {open ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>

        <nav
          id="main-navigation"
          className={open ? 'main-nav is-open' : 'main-nav'}
          aria-label="Navegação principal"
        >
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <a className="nav-cta" href="#contato" onClick={close}>
            Contato <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
