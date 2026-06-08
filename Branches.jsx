/* global React, Icon */

// BRANCHES — two cards, each with a real Google map embed
const BRANCHES = [
  {
    id: "cnx", city: "Chiang Mai", code: "CNX",
    pin: "Tha Phae Gate",
    addr: "69 Kodchasan Rd., Mueang Chiang Mai",
    hours: " 11:00 – 22:00",
    closed: "Open Everyday",
    phone: "081 127 8841",
    parking: "Street parking & D.K. parking lot",
    line: "https://line.me/ti/p/Q5bVcjP7pq",
    order: "https://www.openlink.co/burgerxcnx",
    map: "https://www.google.com/maps?q=69+Kodchasan+Rd+Mueang+Chiang+Mai+Burger+x+Burger&output=embed&z=16",
    directions: "https://maps.app.goo.gl/Cg1cpncESCWDbWZQ6",
    chip: "Flagship",
  },
  {
    id: "cri", city: "Chiang Rai", code: "CRI",
    pin: "Chet Yot",
    addr: "869/138 Central Guesthouse Bldg., Chet Yot Rd., Rop Wiang, Mueang Chiang Rai",
    hours: " 11:00 – 23:00",
    closed: "Open Everyday",
    phone: "065 523 6066",
    parking: "Behind Wang Kham Hotel · easy parking",
    line: "https://line.me/ti/p/Q5bVcjP7pq",
    order: "https://opl.to/burgerxburger.cr",
    map: "https://www.google.com/maps?q=Burger+x+Burger+Chiang+Rai+Chet+Yot&output=embed&z=17",
    directions: "https://maps.app.goo.gl/aPa6Amm4FvTUdoaw7",
    chip: "Newest",
  },
];

const BranchCard = ({ b, i }) => (
  <article className="branch" data-reveal="up" style={{ "--reveal-delay": `${i * 150}ms` }}>
    <div className="branch__map">
      <iframe
        src={b.map}
        title={`Map of Burger X Burger ${b.city}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="branch__map-overlay">
        <span className="chip chip--yellow"><span className="chip__dot" /> Open today</span>
      </div>
    </div>
    <div className="branch__body">
      <div className="branch__header">
        <div>
          <h3 className="branch__name">{b.city}.</h3>
          <div className="branch__code">{b.code} · {b.pin}</div>
        </div>
        <a className="btn btn--secondary btn--sm" href={b.order} target="_blank" rel="noreferrer">
          <Icon name="shopping-bag" size={14} /> Order
        </a>
      </div>

      <div className="branch__rows">
        <div className="branch__row">
          <Icon name="map-pin" size={17} />
          <span><b>{b.pin}</b> · {b.addr}</span>
        </div>
        <div className="branch__row">
          <Icon name="clock" size={17} />
          <span><b>{b.hours}</b> · {b.closed}</span>
        </div>
        <div className="branch__row">
          <Icon name="phone" size={17} />
          <span>{b.phone}</span>
        </div>
        <div className="branch__row">
          <Icon name="car" size={17} />
          <span>{b.parking}</span>
        </div>
      </div>

      <div className="branch__ctas">
        <a
          className="btn btn--ink btn--sm"
          href={b.directions || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.addr)}`}
          target="_blank" rel="noreferrer"
        >
          <Icon name="navigation" size={14} /> Get Directions
        </a>
        <a className="btn btn--ghost btn--sm" href={b.line} target="_blank" rel="noreferrer">
          <Icon name="message-circle" size={14} /> LINE
        </a>
        <a className="btn btn--ghost btn--sm" href={`tel:${b.phone.replace(/\s/g, "")}`}>
          <Icon name="phone" size={14} /> Call
        </a>
      </div>
    </div>
  </article>
);

const BranchesSection = () => (
  <section className="section" id="branches">
    <div className="container">
      <div className="cat-meta" data-reveal="up" style={{ marginBottom: 48 }}>
        <div>
          <span className="eyebrow">Find Your Branch</span>
          <h2 className="h-section" style={{ marginTop: 14 }}>
            Two cities,<br/>one taste.
          </h2>
        </div>
        <p className="cat-meta__copy">
          We're in the Old City of Chiang Mai and on Chet Yot Rd. in Chiang Rai. Tap a
          card for directions, hours, or to start an order.
        </p>
      </div>

      <div className="branches-grid">
        {BRANCHES.map((b, i) => <BranchCard key={b.id} b={b} i={i} />)}
      </div>
    </div>
  </section>
);

window.BranchesSection = BranchesSection;

// REVIEWS — real, from Google + Tripadvisor (trimmed of hype words)
const REVIEWS = [
  {
    rating: 5,
    text: "Burger X Burger does the smash burger right — one of the best I've had. Good salads, veggie burgers, and a wide selection of beef, pork and chicken. The new location is spacious and even has a pool table.",
    name: "International George",
    role: "Tripadvisor · New York City",
    color: "ink",
  },
  {
    rating: 5,
    text: "The service and the burger were really good — juicy, well-made. Place is clean, interior just right. You can tell the husband-and-wife shop cares. The veggie option was great too.",
    name: "Ankit Patel",
    role: "Google Local Guide · Chiang Mai",
    color: "yellow",
  },
  {
    rating: 5,
    text: "Smash burger and onion rings were delicious. The house sauce — really good, hadn't had anything like it before. The people running it are nice and helpful.",
    name: "Nathan Piland",
    role: "Google Local Guide · Chiang Mai",
    color: "ink",
  },
  {
    rating: 5,
    text: "Juicy and full of flavor, reasonable price too. We had a beef and chicken burger each and upgraded one — would definitely come back.",
    name: "jam",
    role: "Google Local Guide · Chiang Rai",
    color: "red",
  },
  {
    rating: 5,
    text: "Veggie and beef smash burger, both good. The house sauce works wonderfully with the potato wedges. Clean and comfy — indoor and outdoor seating.",
    name: "C W",
    role: "Google Local Guide · Chiang Mai",
    color: "yellow",
  },
  {
    rating: 5,
    text: "Chicken, pork, and beef burgers with salads — all good. The only photo I have is of empty plates.",
    name: "Bruce Collard",
    role: "Google Local Guide · Chiang Rai",
    color: "ink",
  },
  {
    rating: 5,
    text: "Good burgers at a fair price for the area and quality. Friendly staff, quiet room. No doubt we'll come back.",
    name: "Teo & Julia",
    role: "Tripadvisor · Salamanca, Spain",
    color: "yellow",
  },
];

const ReviewsSection = () => {
  const scrollerRef = React.useRef(null);
  const scroll = (dir) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({ left: dir * 380, behavior: "smooth" });
  };
  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <div className="cat-meta" data-reveal="up" style={{ marginBottom: 36 }}>
          <div>
            <span className="eyebrow">Word on the Street</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>What folks are saying.</h2>
          </div>
          <p className="cat-meta__copy">
            Real reviews from Google &amp; Tripadvisor — Chiang Mai and Chiang Rai
            regulars, food bloggers, and first-time visitors.
          </p>
        </div>
      </div>

      <div className="reviews__scroller" ref={scrollerRef}>
        {REVIEWS.map((r, i) => (
          <article
            key={i}
            className={`review-card review-card--${r.color === "ink" ? "" : r.color}`}
            style={r.color === "ink" ? {} : {}}
            data-reveal="up"
          >
            <div className="review-card__rating" aria-label={`${r.rating} stars`}>
              {"★".repeat(r.rating)}
            </div>
            <p className="review-card__quote">{r.text}</p>
            <div className="review-card__author">
              <div className="review-card__avatar" style={{
                background: `linear-gradient(135deg, ${["#F7C518","#E62A1F","#6BB04A","#F08A2E","#C58E5A","#E9D2A7"][i % 6]}, #2E170E)`
              }} />
              <div>
                <strong>{r.name}</strong>
                <small>{r.role}</small>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="container">
        <div className="reviews__controls" data-reveal="fade">
          <button className="reviews__btn" onClick={() => scroll(-1)} aria-label="Previous">
            <Icon name="arrow-left" size={20} />
          </button>
          <button className="reviews__btn" onClick={() => scroll(1)} aria-label="Next">
            <Icon name="arrow-right" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

window.ReviewsSection = ReviewsSection;
