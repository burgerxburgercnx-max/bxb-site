/* global React, Icon */

// VEGGIE SECTION — dedicated plant-based menu page
// References supplied by the user: Sunrise-style hero, 6-step "Create Your Own"
// builder, 3 Signature Veggie burgers, plus Veggie Selections.

const VEGGIE_STEPS = [
  {
    n: "01", t: "Choose Your Bun",
    options: [
      { name: "Bun A", sub: "Toasted sandwich bread", tone: "tan" },
      { name: "Bun B", sub: "Charcoal bun", tone: "ink" },
    ],
  },
  {
    n: "02", t: "Fresh It Up",
    options: [
      { name: "Lettuce", tone: "leaf" },
      { name: "Tomato", tone: "red" },
      { name: "Onions", tone: "cream" },
      { name: "Pickle", tone: "leaf", badge: "+10" },
    ],
  },
  {
    n: "03", t: "Plant-Based Meat",
    options: [
      { name: "Plant-Based Ground", sub: "Soybean & canola blend", tone: "tan", badge: "+55", wide: true },
    ],
  },
  {
    n: "04", t: "Any Topping?",
    options: [
      { name: "Cheddar", tone: "yellow", badge: "+20" },
      { name: "Egg", tone: "cream", badge: "+20" },
      { name: "Pineapple", tone: "yellow", badge: "+20" },
      { name: "Onion Rings", tone: "tan", badge: "+20" },
    ],
  },
  {
    n: "05", t: "Sauce",
    options: [
      { name: "Mustard", tone: "yellow" },
      { name: "Mayo", tone: "cream" },
      { name: "BBQ", tone: "red" },
      { name: "BxB Sauce x2", tone: "tan" },
    ],
  },
  {
    n: "06", t: "Mini Side (free, pick 1)",
    options: [
      { name: "Wedges", tone: "tan" },
      { name: "Fries", tone: "yellow" },
      { name: "Onion Rings", tone: "tan" },
      { name: "Salad", tone: "leaf" },
    ],
  },
];

const TONE = {
  tan:   { bg: "#E9D2A7", fg: "#2E170E" },
  ink:   { bg: "#1A0C07", fg: "#FAF4E6" },
  leaf:  { bg: "#6BB04A", fg: "#FAF4E6" },
  red:   { bg: "#EB3420", fg: "#fff" },
  cream: { bg: "#FAF4E6", fg: "#2E170E" },
  yellow:{ bg: "#FFB810", fg: "#2E170E" },
};

const VEGGIE_SIGNATURE = [
  {
    name: "Double Cheese Veggie",
    desc: "Double plant-based patties, double cheddar, lettuce, tomato, onion.",
    note: "Contains dairy.",
    img: "https://images.unsplash.com/photo-1610440042657-612c34d95e9f?w=900&auto=format&fit=crop&q=80",
    tone: "tan",
  },
  {
    name: "Miami Veggie",
    desc: "Plant-based patty, onion rings, pineapple, double cheddar, lettuce, tomato, onion.",
    note: "Contains dairy.",
    img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=900&auto=format&fit=crop&q=80",
    tone: "yellow",
  },
  {
    name: "The Rock Veggie",
    desc: "Plant-based patty, onion rings, eggs, double cheddar, lettuce, tomato, onion.",
    note: "Contains dairy & eggs.",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&auto=format&fit=crop&q=80",
    tone: "ink",
  },
];

const VEGGIE_SELECTIONS = {
  Salad: [
    { name: "Caesar", sub: "Choice of dressing" },
    { name: "Balsamic", sub: "Choice of dressing" },
    { name: "Japanese Sesame", sub: "Choice of dressing", rec: true },
  ],
  Soup: [
    { name: "Corn Soup", sub: "House recipe", rec: true },
    { name: "Mushroom Soup", sub: "House recipe" },
  ],
  Sides: [
    { name: "Wedges Potatoes", sub: "Hand-cut, double-fried", rec: true },
    { name: "French Fries", sub: "Classic" },
    { name: "Onion Rings", sub: "Hand-breaded" },
    { name: "Garlic Bread", sub: "Toasted, buttery" },
  ],
};

const Veggie = () => {
  const { t } = window.useLang();
  return (
  <section className="section veggie" id="veggie">
    <div className="container">
      <div className="veggie__prestory" data-reveal="up">
        <span className="eyebrow">{t('veggie_eyebrow')}</span>
        <p>{t('veggie_pre')}</p>
      </div>

      {/* Section header — clean centered banner */}
      <div className="veggie__head" data-reveal="up">
        <div className="vbanner">
          <div className="vbanner__leaf vbanner__leaf--top" aria-hidden="true">
            <Icon name="leaf" size={36} strokeWidth={2.4} />
          </div>
          <strong className="vbanner__title">{t('veggie_banner_t')}</strong>
          <span className="vbanner__sub">{t('veggie_banner_sub')}</span>
        </div>
        <h2 className="h-section veggie__title">
          <span className="script">{t('veggie_h')}</span>
        </h2>
        <p className="lead">{t('veggie_lead')}</p>
      </div>

      {/* Hero card — now the BUILD-YOUR-OWN box: photo left, six-step rail right */}
      <div className="veggie__hero" data-reveal="up">
        <div className="veggie__hero-photo">
          <img
            src="img/make-your-own.jpg"
            alt="Black bun burger with fried egg, cheddar, lettuce and onion rings on newspaper"
            loading="lazy"
          />
          <div className="veggie__hero-script">
            Veggie Burger<br/>
            <span>Create Your Own</span>
          </div>
        </div>
        <div className="veggie__hero-body">
          <span className="eyebrow">{t('veggie_hero_eyebrow')}</span>
          <h3 className="veggie__hero-name">
            {t('veggie_hero_name')}<span className="dot">.</span>
          </h3>
          <p className="veggie__hero-desc">{t('veggie_hero_desc')}</p>
          <ol className="veggie__steprail">
            {VEGGIE_STEPS.map((s) => (
              <li key={s.n} className="veggie__steprail-item">
                <span className="veggie__steprail-num">{s.n}</span>
                <span className="veggie__steprail-title">{t('step' + s.n.replace(/^0/, ''))}</span>
              </li>
            ))}
          </ol>
          <div className="veggie__hero-addons">
            <div className="veggie__addons-label">{t('veggie_pair')}</div>
            <div className="veggie__addons">
              {[
                { name: "Fried Egg" },
                { name: "Pineapple" },
                { name: "Extra Cheese" },
                { name: "Onion Rings" },
              ].map((a, i) => (
                <div key={i} className="veggie__addon">
                  <div className="veggie__addon-thumb" style={{
                    background: ["#F2C14E","#F6A623","#F4C430","#C8862E"][i]
                  }}>
                    <Icon name="check" size={12} />
                  </div>
                  <span>{a.name}</span>
                </div>
              ))}
              <button className="veggie__addon veggie__addon--add" aria-label="Add another">
                <span className="veggie__addon-thumb veggie__addon-thumb--add">+</span>
                <span>More</span>
              </button>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 4 }}>
            <a className="btn btn--primary" href="https://line.me/ti/p/Q5bVcjP7pq" target="_blank" rel="noreferrer">
              <Icon name="utensils-crossed" size={16} /> {t('veggie_order')}
            </a>
            <a className="btn btn--ghost" href="#menu">{t('veggie_see_menu')}</a>
          </div>
        </div>
      </div>

      {/* Plant-Based Hamburg — smaller signature box under the builder */}
      <div className="veggie__hamburg" data-reveal="up">
        <div className="veggie__hamburg-photo">
          <img
            src="img/IMG_1749.jpeg"
            alt="Plant-based hamburg patty served with fries and a fresh salad"
            loading="lazy"
          />
        </div>
        <div className="veggie__hamburg-body">
          <span className="eyebrow">House Special · Veggie</span>
          <h3 className="veggie__hamburg-name">
            Plant-Based Hamburg<span className="dot">.</span>
          </h3>
          <p className="veggie__hamburg-desc">
            A flavor-packed, 150g meat-free patty grilled to golden — served with
            fries and a Japanese salad. A perfect vegetarian-friendly twist on a
            classic favorite.
          </p>
          <div className="patty-picker">
            <div className="patty-picker__label">Choose your patty</div>
            <div className="patty-picker__opts">
              <label className="patty-opt patty-opt--main">
                <input type="radio" name="hamburg-patty" defaultChecked />
                <span className="patty-opt__box" aria-hidden="true"></span>
                <span className="patty-opt__text">Plant-Based</span>
              </label>
              <label className="patty-opt patty-opt--alt">
                <input type="radio" name="hamburg-patty" />
                <span className="patty-opt__box" aria-hidden="true"></span>
                <span className="patty-opt__text">Beef</span>
              </label>
              <label className="patty-opt patty-opt--alt">
                <input type="radio" name="hamburg-patty" />
                <span className="patty-opt__box" aria-hidden="true"></span>
                <span className="patty-opt__text">Pork</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Veggie Selections — other plant items */}
      <div className="veggie__selections">
        <div className="cat-meta" data-reveal="up" style={{ marginBottom: 32 }}>
          <div>
            <span className="eyebrow">Veggie Selections</span>
            <h3 className="h-section" style={{ marginTop: 14, fontSize: "clamp(30px,3.6vw,52px)" }}>
              The rest of the counter.
            </h3>
          </div>
          <p className="cat-meta__copy">
            Salads, soups and sides — built on the same fresh-by-order rule. Mix and
            match with any burger.
          </p>
        </div>

        <div className="veggie__sel-grid">
          {Object.entries(VEGGIE_SELECTIONS).map(([cat, items], i) => (
            <div key={cat} className="veggie__sel-card" data-reveal="up" style={{ "--reveal-delay": `${i * 120}ms` }}>
              <div className="veggie__sel-head">
                <Icon name={cat === "Salad" ? "salad" : cat === "Soup" ? "soup" : "utensils-crossed"} size={18} />
                <h4>{cat}</h4>
                {cat === "Salad" ? <span className="veggie__sel-note">Choice of dressing</span> : null}
              </div>
              <ul className="veggie__sel-list">
                {items.map((it, j) => (
                  <li key={j}>
                    <span className="veggie__sel-name">
                      {it.name}
                      {it.rec ? <span className="veggie__sel-rec">★ Recommend</span> : null}
                    </span>
                    <span className="veggie__sel-sub">{it.sub}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
  );
};

window.Veggie = Veggie;
