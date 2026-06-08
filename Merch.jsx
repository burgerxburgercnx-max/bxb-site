/* global React, Icon */

// MERCH section
const MERCH = [
  { name: "BxB Mascot Tee", desc: "Heavy cotton, washed black, embroidered patch.", price: "฿390", tag: "Best Seller", img: "img/merch-tee-mascot.jpg" },
  { name: "Sticker Set", desc: "Collector sticker sheets — all characters, multiple volumes.", price: "฿320", tag: "Combo", img: "img/merch-sticker.jpg" },
  { name: "BxB Cap", desc: "Black twill, embroidered BURGER X BURGER wordmark.", price: "฿390", tag: "New", img: "img/merch-cap.png" },
  { name: "Logo Tee", desc: "Oversized black tee, embroidered chest logo.", price: "฿390", tag: null, img: "img/merch-tee-logo.jpg" },
];

const MerchSection = () => {
  const { t } = window.useLang();
  return (
  <section className="section" id="merch">
    <div className="container">
      <div className="cat-meta" data-reveal="up" style={{ marginBottom: 40 }}>
        <div>
          <span className="eyebrow">{t('merch_eyebrow')}</span>
          <h2 className="h-section" style={{ marginTop: 14 }}>
            Take a piece of<br/>the hangout home.
          </h2>
        </div>
        <p className="cat-meta__copy">{t('merch_blurb')}</p>
      </div>

      <div className="merch-grid">
        {MERCH.map((m, i) => (
          <article key={i} className="merch-card" data-reveal="up" style={{ "--reveal-delay": `${i * 120}ms` }}>
            <div className="merch-card__img">
              <img src={m.img} alt={m.name} loading="lazy" />
              {m.tag ? <span className="merch-card__tag">{m.tag}</span> : null}
            </div>
            <div className="merch-card__body">
              <div className="merch-card__name">{m.name}</div>
              <div className="merch-card__desc">{m.desc}</div>
              <div className="merch-card__foot">
                <div className="merch-card__price">{m.price}</div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div data-reveal="up" style={{
        marginTop: 40, padding: 28,
        background: "var(--bxb-ink)", color: "var(--bxb-cream)",
        border: "2px solid var(--bxb-ink)", borderRadius: "var(--r-lg)",
        boxShadow: "var(--shadow-pop-lg)",
        display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap",
      }}>
        <div style={{ flex: 1, minWidth: 280 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, color: "var(--bxb-yellow)" }}>
            <Icon name="package" size={20} />
            <strong style={{ letterSpacing: ".18em", textTransform: "uppercase", fontSize: 12 }}>{t('merch_enquire_label')}</strong>
          </div>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 28, lineHeight: 1, margin: "0 0 6px" }}>
            {t('merch_enquire_h')}
          </h3>
          <p style={{ color: "var(--bxb-fog)", margin: 0, fontSize: 14, maxWidth: "50ch" }}>
            {t('merch_enquire_body')}
          </p>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a className="btn btn--secondary" href="https://line.me/ti/p/Q5bVcjP7pq" target="_blank" rel="noreferrer">
            <Icon name="message-circle" size={16} /> LINE OA
          </a>
          <a className="btn btn--secondary" href="tel:+66811278841">
            <Icon name="phone" size={16} /> 081 127 8841
          </a>
        </div>
      </div>
    </div>
  </section>
  );
};

window.MerchSection = MerchSection;

// ORDER &amp; CONTACT — single sticker card with all order channels
const OrderContact = () => {
  const { t } = window.useLang();
  return (
  <section className="section" id="contact">
    <div className="container">
      <div className="order-card" data-reveal="up">
        <div className="order-card__copy">
          <span className="eyebrow">{t('order_eyebrow')}</span>
          <h2 className="h-section">{t('order_h')}</h2>
          <p className="lead">{t('order_lead')}</p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 8 }}>
            <a className="btn btn--primary btn--lg" href="https://line.me/ti/p/Q5bVcjP7pq" target="_blank" rel="noreferrer">
              <Icon name="message-circle" size={18} /> {t('order_via_line')}
            </a>
          </div>
        </div>

        <div>
          <div style={{ fontFamily: "var(--font-brand)", fontWeight: 700, fontSize: 12, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--bxb-mute)", marginBottom: 14 }}>
            {t('order_delivery')}
          </div>
          <div className="order-links">
            <a className="order-link" href="https://www.openlink.co/burgerxcnx" target="_blank" rel="noreferrer">
              <span className="order-link__icon order-link__icon--phone"><Icon name="external-link" size={16} /></span>
              <span>{t('ol_cnx_label')}<br/><span className="order-link__sub">{t('ol_cnx_sub')}</span></span>
            </a>
            <a className="order-link" href="https://opl.to/burgerxburger.cr" target="_blank" rel="noreferrer">
              <span className="order-link__icon order-link__icon--phone"><Icon name="external-link" size={16} /></span>
              <span>{t('ol_cr_label')}<br/><span className="order-link__sub">{t('ol_cr_sub')}</span></span>
            </a>
            <a className="order-link order-link--main" href="mailto:burgerxburger.cnx@gmail.com">
              <span className="order-link__icon order-link__icon--mail"><Icon name="mail" size={16} /></span>
              <span>{t('email_cnx_label')}<br/><span className="order-link__sub">burgerxburger.cnx@gmail.com</span></span>
            </a>
            <a className="order-link" href="mailto:burgerxburger.cr@gmail.com">
              <span className="order-link__icon order-link__icon--mail"><Icon name="mail" size={16} /></span>
              <span>{t('email_cr_label')}<br/><span className="order-link__sub">burgerxburger.cr@gmail.com</span></span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};

window.OrderContact = OrderContact;

// FOOTER
const Footer = () => {
  const { t } = window.useLang();
  return (
  <footer className="footer">
    <div className="container">
      <div className="footer__top">
        <div className="footer__brand" data-reveal="up">
          <h3>Burger<span className="x">X</span>Burger</h3>
          <p>{t('footer_copy')}</p>
          <div className="footer__socials" style={{ marginTop: 20 }}>
            <a className="footer__social" href="https://facebook.com/burgerXburger.cr" target="_blank" rel="noreferrer" aria-label="Facebook"><Icon name="facebook" size={18} /></a>
            <a className="footer__social" href="https://instagram.com/burger_x_burger.cr" target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" size={18} /></a>
            <a className="footer__social" href="https://line.me/ti/p/Q5bVcjP7pq" target="_blank" rel="noreferrer" aria-label="LINE"><Icon name="message-circle" size={18} /></a>
            <a className="footer__social" href="#" aria-label="TikTok"><Icon name="music-2" size={18} /></a>
          </div>
        </div>
        <div data-reveal="up" style={{ "--reveal-delay": "120ms" }}>
          <h5>{t('footer_branches')}</h5>
          <ul>
            <li><a href="#branches">{t('footer_cnx')}</a></li>
            <li><a href="#branches">{t('footer_cr')}</a></li>
            <li><a href="#branches">{t('footer_hours')}</a></li>
            <li><a href="#contact">{t('footer_groups')}</a></li>
          </ul>
        </div>
        <div data-reveal="up" style={{ "--reveal-delay": "280ms" }}>
          <h5>{t('footer_more')}</h5>
          <ul>
            <li><a href="#merch">{t('footer_merch')}</a></li>
            <li><a href="#story">{t('footer_story')}</a></li>
            <li><a href="#reviews">{t('footer_reviews')}</a></li>
            <li><a href="#contact">{t('footer_contact')}</a></li>
            <li><a href="mailto:burgerxburger.cnx@gmail.com">burgerxburger.cnx@gmail.com</a></li>
            <li><a href="mailto:burgerxburger.cr@gmail.com">burgerxburger.cr@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div className="footer__giant" aria-hidden="true">BURGER<span className="x">×</span>BURGER</div>
      <div className="footer__bottom">
        <div>{t('footer_copy_right')}</div>
        <div style={{ display: "flex", gap: 18 }}>
          <a href="#">{t('footer_privacy')}</a>
          <a href="#">{t('footer_terms')}</a>
          <a href="#top">{t('footer_top')}</a>
        </div>
      </div>
    </div>
  </footer>
  );
};

window.Footer = Footer;
