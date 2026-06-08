/* global React, Icon, Words */

// Top sticky nav — logo center, links each side, CTA on right.
const TopNav = ({ onJump }) => {
  const [open, setOpen] = React.useState(false);
  const { t, lang, setLang } = window.useLang();
  const toggleLang = () => setLang(lang === 'en' ? 'th' : 'en');
  const links = [
    { id: "menu", label: t('nav_menu') },
    { id: "branches", label: t('nav_branches') },
    { id: "merch", label: t('nav_merch') },
    { id: "story", label: t('nav_story') },
    { id: "reviews", label: t('nav_reviews') },
    { id: "contact", label: t('nav_contact') },
  ];
  const close = (id) => { setOpen(false); if (id) onJump(id); };

  // Lock body scroll while the drawer is open.
  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <nav className="nav">
      <div className="container nav__inner">
        <div className="nav__left">
          {links.slice(0, 3).map((l) => (
            <a key={l.id} className="nav__link" onClick={() => onJump(l.id)} href={`#${l.id}`}>{l.label}</a>
          ))}
        </div>

        <a className="nav__center" onClick={() => onJump("top")} href="#top">
          <img src="assets/logo-full.png" alt="Burger x Burger" />
          <span>Burger<span className="x">X</span>Burger</span>
        </a>

        <div className="nav__right">
          {links.slice(3).map((l) => (
            <a key={l.id} className="nav__link" onClick={() => onJump(l.id)} href={`#${l.id}`}>{l.label}</a>
          ))}
          <button className="nav__lang-btn" onClick={toggleLang} aria-label="Switch language">
            {lang === 'en' ? 'TH' : 'EN'}
          </button>
          <a className="btn btn--primary btn--sm" href="#contact" onClick={(e) => { e.preventDefault(); onJump("contact"); }}>
            <Icon name="message-circle" size={14} /> {t('nav_order')}
          </a>
          <button className="nav__menu-btn" onClick={() => setOpen(true)} aria-label="Open menu">
            <Icon name="menu" size={20} />
          </button>
        </div>
      </div>

      <div className="nav__backdrop" data-open={open} onClick={() => setOpen(false)} aria-hidden="true" />

      <aside className="nav__mobile" data-open={open} aria-hidden={!open}>
        <button className="nav__mobile-close" onClick={() => setOpen(false)} aria-label="Close menu">
          <Icon name="x" size={20} />
        </button>
        {links.map((l) => (
          <a key={l.id} onClick={(e) => { e.preventDefault(); close(l.id); }} href={`#${l.id}`}>{l.label}</a>
        ))}
        <button className="nav__lang-btn nav__lang-btn--mobile" onClick={() => { toggleLang(); setOpen(false); }}>
          {lang === 'en' ? '🇹🇭 ภาษาไทย' : '🇬🇧 English'}
        </button>
        <a className="btn btn--primary" href="https://line.me/ti/p/Q5bVcjP7pq" target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          <Icon name="message-circle" size={16} /> {t('nav_order_line')}
        </a>
      </aside>
    </nav>
  );
};

window.TopNav = TopNav;

// HERO — Big editorial type left, circular burger photo right with stickers
const Hero = ({ onJump }) => {
  return (
    <header className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__copy">
          {(() => { const { t } = window.useLang(); return (
          <>
          <span className="eyebrow" data-reveal="fade">{t('hero_eyebrow')}</span>
          <h1 className="hero__title">
            <span className="row"><Words text="Made" delay={150} /></span>
            <span className="row row--red"><Words text="Fresh" delay={300} /></span>
            <span className="row row--out"><Words text="By Order." delay={450} /></span>
          </h1>
          <p className="hero__lead" data-reveal="up" style={{ "--reveal-delay": "900ms" }}>
            {t('hero_lead')}
          </p>
          <div className="hero__ctas" data-reveal="up" style={{ "--reveal-delay": "1050ms" }}>
            <a className="btn btn--primary btn--lg btn--glow" href="https://line.me/ti/p/Q5bVcjP7pq" target="_blank" rel="noreferrer">
              <Icon name="utensils-crossed" size={18} /> {t('hero_cta_order')}
            </a>
            <button className="btn btn--ghost btn--lg" onClick={() => onJump("menu")}>
              <Icon name="book-open" size={18} /> {t('hero_cta_menu')}
            </button>
            <button className="btn btn--ghost btn--lg" onClick={() => onJump("branches")}>
              <Icon name="map-pin" size={18} /> {t('hero_cta_branch')}
            </button>
          </div>
          </>
          );})()}

        </div>

        <div className="hero__art" data-reveal="scale">
          <div className="hero__photo">
            <img
              src="img/home-hero.png"
              alt="Smash burger with melted cheese, signature sauce"
              loading="eager"
            />
          </div>
          {(() => { const { t } = window.useLang(); return (
          <>
          <div className="hero__sticker hero__sticker--tl">
            {t('hero_s1a')}<br/>{t('hero_s1b')}
          </div>
          <div className="hero__sticker hero__sticker--br">
            {t('hero_s2a')}<br/>{t('hero_s2b')}<br/>{t('hero_s2c')}
          </div>
          </>
          );})()}
        </div>
      </div>
    </header>
  );
};

window.Hero = Hero;

// Marquee strip — runs between hero and next section
const Marquee = () => {
  const { t } = window.useLang();
  const items = [
    t('mq1'), t('mq2'), t('mq3'),
  ];
  const row = (
    <span>
      {items.map((t, i) => (
        <React.Fragment key={i}>
          {t}
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="currentColor" /></svg>
        </React.Fragment>
      ))}
    </span>
  );
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row}{row}{row}
      </div>
    </div>
  );
};

window.Marquee = Marquee;
