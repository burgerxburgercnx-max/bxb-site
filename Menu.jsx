/* global React, Icon, Star */

const CATEGORIES = {
  beef: {
    name: "Beef",
    blurb: "150g hand-formed patties, smashed crisp. The line everyone starts with.",
    photo: "img/IMG_5182.jpeg",
    items: [
      { name: "Smash Burger (Beef)", desc: "Double smashed 100g beef patties, pickle, cheddar cheese, caramelised onions, BxB sauce. Served with mini side.", lead: true },
      { name: "Beef Burger", desc: "150g beef patty, cheddar cheese, caramelised onions, tomato, lettuce, BxB secret sauce. Served with mini side." },
      { name: "Double Cheese (Beef)", desc: "120g × 2 beef patties, double cheddar cheese, caramelised onions, tomato, lettuce, BxB sauce." },
      { name: "The Rock", desc: "Double beef 150g patties, double cheddar, onion rings, bacon — the big one." },
      { name: "CNX The Crunchy (Beef)", desc: "Double smashed beef patties (100g each), double cheddar, pickle, crunchy skin pork on top." },
      { name: "Miami", desc: "150g beef patty, ham, pineapple, double cheddar, tomato, lettuce — sweet, salty, layered." },
    ],
  },
  pork: {
    name: "Pork",
    blurb: "House-ground pork shoulder, smashed crisp. Northern-Thai flavor energy.",
    photo: "https://images.unsplash.com/photo-1521305916504-4a1121188589?w=1400&auto=format&fit=crop&q=80",
    items: [
      { name: "Smash Burger (Pork)", desc: "Double smashed 100g pork patties, pickle, cheddar cheese, caramelised onions, BxB sauce. Served with mini side.", lead: true },
      { name: "Pork Burger", desc: "150g pork patty, cheddar cheese, caramelised onions, tomato, lettuce, BxB secret sauce. Served with mini side." },
      { name: "Double Cheese (Pork)", desc: "120g × 2 pork patties, double cheddar cheese, caramelised onions, tomato, lettuce, BxB sauce." },
      { name: "The Meltdown", desc: "150g pork patty dripping with rich, molten cheese, pickle — the cheese-pull burger." },
      { name: "CNX The Crunchy (Pork)", desc: "Double smashed pork patties (100g each), double cheddar, pickle, crunchy skin pork on top." },
    ],
  },
  chicken: {
    name: "Chicken / Fish",
    blurb: "Crispy chicken or fish fillet — never the dry-breast kind.",
    photo: "img/IMG_1818.jpeg",
    items: [
      { name: "Chicken Burger", desc: "Crispy chicken fillet patty, cheddar cheese, caramelised onions, tomato, lettuce, BxB sauce. Served with mini side.", lead: true },
      { name: "Fish Burger", desc: "Crispy fish fillet patty, cheddar cheese, caramelised onions, tomato, lettuce, BxB sauce. Served with mini side." },
      { name: "Double Crunch (Chicken)", desc: "Two crispy chicken fillets, double cheddar, pickle, BxB sauce — for the hungry day." },
      { name: "Spicy Chicken", desc: "Cayenne-glazed chicken fillet, chili mayo, slaw, dill pickle — with a slap of heat." },
    ],
  },
  vegan: {
    name: "Veggie",
    blurb: "Plant-based patties. Not an afterthought — a real burger.",
    photo: "img/IMG_1753.jpeg",
    items: [
      { name: "Double Cheese Veggie", desc: "Double plant-based patties, double cheddar cheese, lettuce, tomato, onion. *Contains dairy.", lead: true },
      { name: "Miami Veggie", desc: "Plant-based patty, onion rings, pineapple, double cheddar, lettuce, tomato, onion. *Contains dairy." },
      { name: "The Rock Veggie", desc: "Plant-based patty, onion rings, eggs, double cheddar, lettuce, tomato, onion. *Contains dairy &amp; eggs." },
    ],
  },
};

// Featured Menu — category tabs + split panel/photo
const MenuSection = () => {
  const [cat, setCat] = React.useState("beef");
  const { t } = window.useLang();
  const c = CATEGORIES[cat];
  return (
    <section className="section" id="menu">
      <div className="container">
        <div className="cat-meta" data-reveal="up">
          <div>
            <span className="eyebrow">{t('menu_eyebrow')}</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>
              {t('menu_h1')}<br/>{t('menu_h2')}
            </h2>
          </div>
          <p className="cat-meta__copy">{t('menu_blurb')}</p>
        </div>

        <div className="feature" key={cat}>
          <div className="feature__panel" data-reveal="up">
            <span className="eyebrow">{t('menu_house')}</span>
            <h3 className="feature__title">{t('menu_from')} {t('cat_' + cat + '_name')}<br/>{t('menu_counter')}</h3>
            <div className="feature__list">
              {c.items.map((it, i) => {
                // "CNX The Crunchy (X)" → "CNX" on its own line in red,
                // remainder on the next line.
                const renderName = () => {
                  if (it.name.startsWith("CNX ")) {
                    return (
                      <>
                        <span style={{ color: "var(--bxb-red)", display: "block", fontSize: 12, letterSpacing: ".18em", textTransform: "uppercase" }}>CNX</span>
                        <span>{it.name.slice(4)}</span>
                      </>
                    );
                  }
                  return it.name;
                };
                return (
                  <div key={i} className={`feature__row${it.lead ? " feature__row--lead" : ""}`}>
                    <div>
                      <div className="feature__name">{renderName()}</div>
                      <div className="feature__desc">{it.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <p style={{ fontSize: 12, color: "var(--bxb-fog)", margin: "4px 0 0", fontStyle: "italic" }}>
              {t('menu_price_note')}
            </p>
            <div style={{ marginTop: 8, display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
              <a className="btn btn--secondary" href="#contact" onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("contact");
                if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: "smooth" });
              }}>
                <Icon name="utensils-crossed" size={16} /> {t('menu_order')}
              </a>
            </div>
          </div>

          <div className="feature__photo" data-reveal="scale">
            <img src={c.photo} alt={`${t('cat_' + cat + '_name')} feature photo`} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
};

window.MenuSection = MenuSection;

// CNX THE CRUNCHY — branch-exclusive feature section (replaces the old "Newest" radial)
const RadialMenu = () => {
  const { t } = window.useLang();
  return (
    <section className="section cnx-crunchy" id="newest">
      <div className="container">
        <div className="center-text" data-reveal="up" style={{ marginBottom: 56 }}>
          <span className="eyebrow" style={{ color: "var(--bxb-red)" }}>
            <Icon name="map-pin" size={12} /> {t('cnx_eyebrow')}
          </span>
          <h2 className="h-section" style={{ marginTop: 14 }}>
            {t('cnx_h')}
          </h2>
        </div>
        <div className="crunchy">
          <div className="crunchy__col crunchy__col--left">
            <div className="crunchy__detail" data-reveal="up">
              <div className="crunchy__detail-head"><Icon name="beef" size={16} /><span>{t('cnx_d1h')}</span></div>
              <p>{t('cnx_d1b')}</p>
            </div>
            <div className="crunchy__detail" data-reveal="up" style={{ "--reveal-delay": "120ms" }}>
              <div className="crunchy__detail-head"><Icon name="layers" size={16} /><span>{t('cnx_d2h')}</span></div>
              <p>{t('cnx_d2b')}</p>
            </div>
          </div>

          {/* CENTRE — burger photo with CNX badge sitting below */}
          <div className="crunchy__center-wrap" data-reveal="scale">
            <div className="crunchy__center">
              <div className="crunchy__stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={22} />
                ))}
              </div>
              <img
                src="img/cnx-crunchy.png"
                alt="CNX The Crunchy — double smashed burger with crunchy skin pork on top"
                loading="lazy"
              />
            </div>
            <div className="crunchy__badge" aria-hidden="true">
              <span className="crunchy__badge-pill">CNX</span>
              <span className="crunchy__badge-name">The Crunchy</span>
            </div>
          </div>

          <div className="crunchy__col crunchy__col--right">
            <div className="crunchy__detail" data-reveal="up">
              <div className="crunchy__detail-head"><Icon name="ham" size={16} /><span>{t('cnx_d3h')}</span></div>
              <p>{t('cnx_d3b')}</p>
            </div>
            <div className="crunchy__detail" data-reveal="up" style={{ "--reveal-delay": "120ms" }}>
              <div className="crunchy__detail-head"><Icon name="map-pin" size={16} /><span>{t('cnx_d4h')}</span></div>
              <p>{t('cnx_d4b')}</p>
            </div>
          </div>
        </div>
        <div className="crunchy__cta" data-reveal="up">
          <a className="btn btn--primary btn--lg" href="https://www.openlink.co/burgerxcnx" target="_blank" rel="noreferrer">
            <Icon name="utensils-crossed" size={18} /> {t('cnx_cta')}
          </a>
        </div>
      </div>
    </section>
  );
};

window.RadialMenu = RadialMenu;
