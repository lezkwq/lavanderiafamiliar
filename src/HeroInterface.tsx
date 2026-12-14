import { useEffect, useRef, useState } from "react";
import { navigation, whatsappLink } from "./data/contact";

const whatsapp = whatsappLink();

export function HeroInterface() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    menu.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
      if (event.key === "Tab" && menu.current) {
        const links = menu.current.querySelectorAll<HTMLAnchorElement>("a");
        const first = links[0],
          last = links[links.length - 1];
        if (event.shiftKey && document.activeElement === menuButton.current) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          menuButton.current?.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          menuButton.current?.focus();
        }
      }
    };
    const outside = (event: PointerEvent) => {
      if (
        !menu.current?.contains(event.target as Node) &&
        !menuButton.current?.contains(event.target as Node)
      )
        setMenuOpen(false);
    };
    const desktop = matchMedia("(min-width: 1024px)");
    const resize = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    desktop.addEventListener("change", resize);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
      desktop.removeEventListener("change", resize);
    };
  }, [menuOpen]);

  return (
    <div className="hero-interface">
      <header className="site-header">
        <a
          className="brand-signature"
          href="#inicio"
          aria-label="Lavanderia Familiar início"
        >
          <img
            className="official-header-logo"
            src="/brand/familiar-header.png"
            width="448"
            height="370"
            alt="Lavanderia Familiar"
          />
        </a>
        <nav className="desktop-navigation" aria-label="Navegação principal">
          {navigation.map(([label, href]) => (
            <a
              key={href}
              href={href}
              aria-current={href === "#inicio" ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          className="header-contact"
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          Fale conosco
        </a>
        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={menuOpen ? "menu-lines is-open" : "menu-lines"}>
            <span />
            <span />
          </span>
        </button>
        <div
          ref={menu}
          id="mobile-navigation"
          className="mobile-menu"
          hidden={!menuOpen}
        >
          <nav aria-label="Navegação mobile">
            {navigation.map(([label, href]) => (
              <a
                key={href}
                href={href}
                aria-current={href === "#inicio" ? "page" : undefined}
                onClick={() => {
                  setMenuOpen(false);
                  menuButton.current?.focus();
                }}
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            className="mobile-menu-contact"
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Fale conosco
          </a>
        </div>
      </header>
      <div className="hero-copy">
        <p className="hero-eyebrow">LAVANDERIA EM JARAGUÁ DO SUL</p>
        <h1>
          <span>
            Mais cuidado
            <br className="hero-mobile-break" /> com suas roupas.
          </span>
          <span>
            Mais tempo
            <br className="hero-mobile-break" /> para você.
          </span>
        </h1>
        <p className="hero-description description-desktop">
          Tapetes, edredons, cobertores, cortinas e roupas. Cuidado profissional
          com suas peças, com a praticidade da coleta e entrega.
        </p>
        <p className="hero-description description-mobile">
          Cuidado profissional com suas peças, com coleta e entrega.
        </p>
        <div className="hero-actions">
          <a
            className="primary-cta"
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Pedir orçamento
          </a>
          <a className="secondary-cta" href="#servicos">
            Conhecer serviços
          </a>
        </div>
      </div>
    </div>
  );
}
