/* global React, Icon, Star */

// STORY / ABOUT — three pillars + lead photo
const Story = () => {
  const { t } = window.useLang();
  return (
  <section className="section story" id="story">
    <div className="container">
      <div className="story__head">
        <div data-reveal="up">
          <span className="eyebrow">{t('story_eyebrow')}</span>
          <h2 className="h-section" style={{ marginTop: 14 }}>
            {t('story_h')}<br/>
            <span className="script" style={{ display: "inline-block", marginTop: 8 }}>{t('story_script')}</span>
          </h2>
        </div>
        <p className="lead" data-reveal="up" style={{ "--reveal-delay": "120ms" }}>
          {t('story_lead')}
        </p>
      </div>
      <div className="story__pillars">
        {[
          { n: "01", tk: "p1t", ck: "p1c" },
          { n: "02", tk: "p2t", ck: "p2c" },
          { n: "03", tk: "p3t", ck: "p3c" },
        ].map((p, i) => (
          <div key={i} className="pillar" data-reveal="up" style={{ "--reveal-delay": `${i * 120}ms` }}>
            <div className="pillar__num">{p.n}</div>
            <div className="pillar__title">{t(p.tk)}</div>
            <div className="pillar__copy">{t(p.ck)}</div>
          </div>
        ))}
      </div>

      <div className="story__mascot" data-reveal="up" style={{ "--reveal-delay": "360ms" }}>
        <img src="img/mascot.png" alt="Burger X Burger mascot crew — burger, fries, toast, drink and black burger holding hands" />
      </div>
    </div>
  </section>
  );
};

window.Story = Story;

// ATMOSPHERE — full bleed photo with caption
// ATMOSPHERE — two side-by-side branch atmosphere blocks
const ATMOSPHERES = [
  {
    city: "Chiang Mai",
    sub: "Tha Phae Gate",
    photo: "img/branch-cnx.png",
    alt: "Warm interior of the Chiang Mai branch — orange walls, colorful chairs, glass partition",
    caption: "Pull up a chair.",
    blurb: "Bright and airy — peachy-pastel walls, pale-blue pendant lights and white tile. Wooden tables and cushioned bench seating give it a cozy, living-room feel. The daytime room.",
    hours: "Open Everyday · 11:00 – 22:00 · Walk-ins welcome, big groups text ahead.",
  },
  {
    city: "Chiang Rai",
    sub: "Chet Yot",
    photo: "img/branch-cr.jpg",
    alt: "Lively Chiang Rai branch at night — pool table, lanterns, packed dining room",
    caption: "Stay a while.",
    blurb: "Dim and classic — a loft-style pub of bare polished concrete, burgundy Chesterfield sofas and thick live-edge tables. Oktoberfest neon and a free pool in the corner. Built for late nights.",
    hours: "Open Everyday · 11:30 – 21:30 · Easy parking, behind Wang Kham Hotel.",
  },
];

const Atmosphere = () => {
  const { t } = window.useLang();
  const ATM = [
    { city: "Chiang Mai", sub: "Tha Phae Gate", photo: "img/branch-cnx.png",
      alt: "Warm interior of the Chiang Mai branch",
      captionKey: "atm_cnx_caption", blurbKey: "atm_cnx_blurb", hoursKey: "atm_cnx_hours" },
    { city: "Chiang Rai", sub: "Chet Yot", photo: "img/branch-cr.jpg",
      alt: "Lively Chiang Rai branch at night",
      captionKey: "atm_cr_caption", blurbKey: "atm_cr_blurb", hoursKey: "atm_cr_hours" },
  ];
  return (
  <section className="atmosphere" id="atmosphere">
    <div className="container">
      <div className="atmosphere__head" data-reveal="up">
        <span className="eyebrow">{t('atm_eyebrow')}</span>
        <h2 className="h-section">{t('atm_h')}</h2>
        <p className="lead center-text" style={{ textAlign: "center", margin: "0 auto" }}>
          {t('atm_lead')}
        </p>
      </div>
      <div className="atmosphere__grid">
        {ATM.map((a, i) => (
          <div className="atmosphere__photo" data-reveal="scale" key={a.city} style={{ "--reveal-delay": `${i * 150}ms` }}>
            <img src={a.photo} alt={a.alt} loading="lazy" />
            <div className="atmosphere__city-tag">
              <span className="chip chip--yellow">{a.city}</span>
              <span style={{ fontFamily: "var(--font-brand)", fontSize: 12, letterSpacing: ".14em", textTransform: "uppercase", color: "rgba(255,255,255,.85)" }}>{a.sub}</span>
            </div>
            <div className="atmosphere__caption">
              <div>
                <h3>{t(a.captionKey)}</h3>
                <p className="atmosphere__blurb">{t(a.blurbKey)}</p>
              </div>
              <p>{t(a.hoursKey)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
  );
};

window.Atmosphere = Atmosphere;
