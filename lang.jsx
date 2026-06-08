/* global React */

// ── Translation strings ───────────────────────────────────────────
const STRINGS = {
  en: {
    // Nav
    nav_menu: "Menu", nav_branches: "Branches", nav_merch: "Merch",
    nav_story: "Our Story", nav_reviews: "Reviews", nav_contact: "Contact",
    nav_order: "Order Now", nav_order_line: "Order via LINE",

    // Hero
    hero_eyebrow: "Now Serving · Chiang Mai & Chiang Rai",
    hero_lead: "A burger bar with a hangout vibe. Beef, pork, chicken & vegan — cooked fresh the moment you order. Pull up a chair, stay a while.",
    hero_cta_order: "Order Now", hero_cta_menu: "View Menu", hero_cta_branch: "Find a Branch",
    hero_s1a: "Made fresh", hero_s1b: "by order!",
    hero_s2a: "Vegan", hero_s2b: "Always", hero_s2c: "Available",

    // Marquee
    mq1: "Made-to-Fresh By Order",
    mq2: "Smashed Beef · Pork · Chicken · Vegan",
    mq3: "Two Cities · Hangout with Flavor",

    // Story
    story_eyebrow: "Our Story · About BxB",
    story_h: "Made-to-fresh.",
    story_script: "Hangout with flavor.",
    story_lead: "We started with a simple idea — craft burgers, smashed to order, no shortcuts. Today we run two kitchens with the same fresh-by-order promise, the same hand-mixed sauces, and the same easygoing diner vibe.",
    p1t: "Make to Order",
    p1c: "Patties are seared the moment your order hits the kitchen — never sitting, never reheated. That's where the crisp edges come from.",
    p2t: "Signature Sauces",
    p2c: "House-mixed in small batches every morning. Our secret sauces are the reason regulars keep coming back.",
    p3t: "Local Hangout Vibe",
    p3c: "Two warm, easygoing rooms in Chiang Mai and Chiang Rai — built for long lunches, late dinners, and that fourth round of fries.",

    // Atmosphere
    atm_eyebrow: "Atmosphere · Two Branch",
    atm_h: "The Hangout.",
    atm_lead: "One crew, two very different rooms. Chiang Mai is bright and easygoing for long lunches; Chiang Rai is a dim, classic pub built for late nights.",
    atm_cnx_caption: "Pull up a chair.",
    atm_cnx_blurb: "Bright and airy — peachy-pastel walls, pale-blue pendant lights and white tile. Wooden tables and cushioned bench seating give it a cozy, living-room feel. The daytime room.",
    atm_cnx_hours: "Open Everyday · 11:00 – 22:00 · Walk-ins welcome, big groups text ahead.",
    atm_cr_caption: "Stay a while.",
    atm_cr_blurb: "Dim and classic — a loft-style pub of bare polished concrete, burgundy Chesterfield sofas and thick live-edge tables. Oktoberfest neon and a free pool in the corner. Built for late nights.",
    atm_cr_hours: "Open Everyday · 11:30 – 21:30 · Easy parking, behind Wang Kham Hotel.",

    // Menu
    menu_eyebrow: "Featured Menu",
    menu_h1: "The line-up,", menu_h2: "by counter.",
    menu_blurb: "Four counters, one smashed-on-order kitchen. Here are the signature picks — full menu on the order app.",
    menu_house: "House Picks",
    menu_from: "From the", menu_counter: "counter.",
    menu_price_note: "Prices vary slightly between Chiang Mai & Chiang Rai — see the full menu in-store or on the order app.",
    menu_order: "Order Now",
    cat_beef_name: "Beef", cat_beef_blurb: "150g hand-formed patties, smashed crisp. The line everyone starts with.",
    cat_pork_name: "Pork", cat_pork_blurb: "House-ground pork shoulder, smashed crisp. Northern-Thai flavor energy.",
    cat_chicken_name: "Chicken / Fish", cat_chicken_blurb: "Crispy chicken or fish fillet — never the dry-breast kind.",
    cat_vegan_name: "Veggie", cat_vegan_blurb: "Plant-based patties. Not an afterthought — a real burger.",

    // CNX Crunchy
    cnx_eyebrow: "Only at CNX · Chiang Mai",
    cnx_h: "The branch exclusive.",
    cnx_d1h: "Beef & Pork",
    cnx_d1b: "Double smashed patties (100g each) — beef or pork — with double cheddar, pickle and crunchy skin pork on top. Built loud either way.",
    cnx_d2h: "The Stack",
    cnx_d2b: "Two 100g smashed patties · double cheddar · house pickles · crunchy skin pork — all tucked into a toasted sandwich bun.",
    cnx_d3h: "Crispy Pork Skin",
    cnx_d3b: "The signature crunch — sheets of crackling pork skin, fried golden and shattering-crisp, layered right on top. That's where \"The Crunchy\" gets its name.",
    cnx_d4h: "Where to Find It",
    cnx_d4b: "Only at the Chiang Mai counter (Tha Phae Gate · 69 Kodchasan Rd.). Not on the Chiang Rai board.",
    cnx_cta: "Order CNX The Crunchy",

    // Veggie
    veggie_eyebrow: "Bring your veggie crew",
    veggie_pre: "When your friend, partner, or sister rolls in plant-based, we don't make them sit there watching you eat. The veggie counter is there for them.",
    veggie_banner_t: "Vegan? We Got You.",
    veggie_banner_sub: "Vegan & vegetarian friendly · A whole counter for plants",
    veggie_h: "build-your-own veggie burger.",
    veggie_lead: "A whole counter just for plants. Pick a signature, or have us build one to order. Every veggie burger comes with a free mini side.",
    veggie_hero_eyebrow: "Build Your Own · Veggie",
    veggie_hero_name: "Make Your Own Burger",
    veggie_hero_desc: "Start with a bun, layer it up, finish with a free mini side. Six quick steps and it's yours — fully plant-based, exactly how you like it.",
    veggie_pair: "Pair with",
    veggie_order: "Order Online", veggie_see_menu: "See full veggie menu",
    step1: "Choose Your Bun", step2: "Fresh It Up", step3: "Plant-Based Meat",
    step4: "Any Topping?", step5: "Sauce", step6: "Mini Side (free, pick 1)",

    // Branches
    branches_eyebrow: "Find Your Branch",
    branches_h1: "Two cities,", branches_h2: "one crew.",
    branches_lead: "Same kitchen standards. Same sauce batches. Different vibes.",
    branch_open: "Open today", branch_order: "Order",
    branch_directions: "Get directions", branch_parking: "Parking", branch_hours: "Hours",

    // Merch
    merch_eyebrow: "Merch & Goods",
    merch_blurb: "Limited tees, caps, totes & our take-home sauce kits. Drop by either branch — or ping us on LINE to reserve.",
    merch_enquire_label: "Enquire to Order",
    merch_enquire_h: "Contact us to order",
    merch_enquire_body: "Our online shop isn't live yet — if you're interested in any merch, drop us a LINE or give us a call. Available at both branches.",

    // Order / Contact
    order_eyebrow: "Order & Contact",
    order_h: "Order in two taps.",
    order_lead: "We send everything through LINE OA — fastest way to get a fresh-by-order burger to your table or door. Pick your branch, pick your patty, we'll handle the rest.",
    order_via_line: "Order via LINE",
    order_delivery: "Delivery Channels",
    ol_cnx_label: "OpenLink · Chiang Mai", ol_cnx_sub: "All delivery channels",
    ol_cr_label: "OpenLink · Chiang Rai", ol_cr_sub: "All delivery channels",
    email_cnx_label: "Email · Chiang Mai", email_cr_label: "Email · Chiang Rai",

    // Footer
    footer_copy: "Craft burgers, smashed fresh by order. Chiang Mai & Chiang Rai. Come on in — let's eat together.",
    footer_branches: "Branches", footer_more: "More",
    footer_cnx: "Chiang Mai — Old City", footer_cr: "Chiang Rai — Chet Yot",
    footer_hours: "Hours & Directions", footer_groups: "Reserve for groups",
    footer_merch: "Merch & Goods", footer_story: "Our Story",
    footer_reviews: "Reviews", footer_contact: "Order & Contact",
    footer_privacy: "Privacy", footer_terms: "Terms",
    footer_top: "Back to top ↑",
    footer_copy_right: "© 2026 Burger X Burger · Chiang Mai & Chiang Rai · All rights reserved",

    // Reviews
    reviews_eyebrow: "Guest Reviews",
    reviews_h1: "What people", reviews_h2: "are saying.",
  },

  th: {
    // Nav
    nav_menu: "เมนู", nav_branches: "สาขา", nav_merch: "เมิร์ช",
    nav_story: "เรื่องราวเรา", nav_reviews: "รีวิว", nav_contact: "ติดต่อ",
    nav_order: "สั่งเลย", nav_order_line: "สั่งผ่าน LINE",

    // Hero
    hero_eyebrow: " · เชียงใหม่ & เชียงราย",
    hero_lead: "เบอร์เกอร์โฮมเมด ทำสดทุกออเดอร์ เนื้อวัว หมู ไก่ และวีแกน — มานั่งชิลล์ด้วยกันได้เสมอ",
    hero_cta_order: "สั่งเลย", hero_cta_menu: "ดูเมนู", hero_cta_branch: "หาสาขา",
    hero_s1a: "ทำสด", hero_s1b: "ทุกออเดอร์!",
    hero_s2a: "มีเมนู", hero_s2b: "วีแกน", hero_s2c: "ตลอด",

    // Marquee
    mq1: "ทำสดทุกออเดอร์",
    mq2: "เนื้อวัว · หมู · ไก่ · วีแกน",
    mq3: "สองเมือง · แฮงเอาท์กับรสชาติ",

    // Story
    story_eyebrow: "เรื่องราวของเรา · About BxB",
    story_h: "สดใหม่ทุกออเดอร์",
    story_script: "เต็มที่กับรสชาติ",
    story_lead: "เราเริ่มจากไอเดียง่ายๆ — ทำสดทุกออเดอร์  วันนี้เรายังคงทำเหมือนเดิม ซอสสูตรลับสูตรเฉพาะ และบรรยากาศผ่อนคลาย",
    p1t: "ทำตามออเดอร์",
    p1c: "แพตตี้ถูกย่างทันทีที่ออเดอร์เข้าครัว ไม่นั่งรอ ไม่อุ่นซ้ำ",
    p2t: "ซอสสูตรเฉพาะ",
    p2c: "ผสมมือทุกเช้า ซอสลับของเราคือเหตุผลที่ขาประจำกลับมาซ้ำ",
    p3t: "บรรยากาศโลคอล",
    p3c: "สองห้องอบอุ่น ผ่อนคลาย ในเชียงใหม่และเชียงราย สร้างมาเพื่อกินข้าวกลางวันยาวๆ มื้อเย็นดึกๆ",

    // Atmosphere
    atm_eyebrow: "บรรยากาศ · สองสาขา",
    atm_h: "พื้นที่แฮงเอาท์",
    atm_lead: "เชียงใหม่สว่างผ่อนคลายสำหรับมื้อกลางวัน เชียงรายเป็นผับคลาสสิกมืดๆ สำหรับคืนดึก",
    atm_cnx_caption: "มานั่งกัน",
    atm_cnx_blurb: "สว่างโปร่ง ผนังสีพีช หลอดไฟสีฟ้าอ่อน กระเบื้องขาว โต๊ะไม้และที่นั่งนุ่มให้ความรู้สึกเหมือนนั่งที่บ้าน ห้องกลางวัน",
    atm_cnx_hours: "เปิดทุกวัน · 11:00 – 22:00 · walk-in ได้เลย กลุ่มใหญ่แจ้งล่วงหน้า",
    atm_cr_caption: "อยู่กันนานๆ",
    atm_cr_blurb: "มืดและคลาสสิก ผับสไตล์ลอฟต์ พื้นคอนกรีตขัดมัน โซฟา Chesterfield โต๊ะไม้หนา มีนีออนและโต๊ะพูลฟรีในมุม สร้างมาเพื่อคืนดึก",
    atm_cr_hours: "เปิดทุกวัน · 11:30 – 21:30 · จอดรถง่าย หลังโรงแรมวังคำ",

    // Menu
    menu_eyebrow: "เมนูแนะนำ",
    menu_h1: "ไลน์อัปเมนู", menu_h2: "แยกตามเคาน์เตอร์",
    menu_blurb: "สดทุกออเดอร์ นี่คือรายการซิกเนเจอร์",
    menu_house: "เมนูแนะนำ",
    menu_from: "เมนูแนะนำ", menu_counter: "",
    menu_price_note: "ราคาอาจแตกต่างเล็กน้อยระหว่างเชียงใหม่ & เชียงราย — ดูเมนูเต็มที่ร้านหรือในแอป",
    menu_order: "สั่งเลย",
    cat_beef_name: "เนื้อวัว", cat_beef_blurb: "แพตตี้ขึ้นรูปมือ 150g สแมชกรอบ เมนูที่ทุกคนเริ่มจากตรงนี้",
    cat_pork_name: "หมู", cat_pork_blurb: "เนื้อหมูไหล่บดเอง สแมชกรอบ กลิ่นอายความเป็นเหนือ",
    cat_chicken_name: "ไก่ / ปลา", cat_chicken_blurb: "ชิ้นไก่หรือปลาทอดกรอบ ไม่แห้ง ไม่จืด",
    cat_vegan_name: "วีแกน", cat_vegan_blurb: "แพตตี้จากพืช ไม่ใช่แค่ออปชั่น — เบอร์เกอร์จริงๆ",

    // CNX Crunchy
    cnx_eyebrow: "เฉพาะสาขา CNX · เชียงใหม่",
    cnx_h: "เมนูเฉพาะสาขา",
    cnx_d1h: "เนื้อวัว & หมู",
    cnx_d1b: "แพตตี้สแมชสองชั้น (100g ต่อชิ้น) เนื้อวัวหรือหมู ชีสเดาบเบิล ผักดอง และแคปหมูเชียงใหม่",
    cnx_d2h: "ส่วนประกอบ",
    cnx_d2b: "แพตตี้สแมช 2 ชิ้น · ชีสดับเบิล · แตงกวาดอง · หนังหมูกรอบ ",
    cnx_d3h: "แคปหมู",
    cnx_d3b: "จุดเด่นของเมนูนี้ คือแคปหมูที่วางซ้อนด้านบน นั่นคือที่มาของชื่อ The Crunchy",
    cnx_d4h: "หาได้ที่ไหน",
    cnx_d4b: "เฉพาะสาขาเชียงใหม่ ",
    cnx_cta: "สั่ง CNX The Crunchy",

    // Veggie
    veggie_eyebrow: "พาทีมวีแกนมาได้เลย",
    veggie_pre: "",
    veggie_banner_t: "วีแกน? เรามีให้",
    veggie_banner_sub: "เมนูวีแกน & มังสวิรัติ",
    veggie_h: "เลือกส่วนผสมของคุณเอง",
    veggie_lead: "เลือกซิกเนเจอร์ หรือให้เราทำตามสั่ง ",
    veggie_hero_eyebrow: " วีแกน",
    veggie_hero_name: "Make Your Own Burger",
    veggie_hero_desc: "เริ่มที่ขนมปัง เพิ่มชั้น หกขั้นตอนง่ายๆ ได้เบอร์เกอร์ในแบบของคุณ",
    veggie_pair: "เพิ่มเติม",
    veggie_order: "สั่งออนไลน์", veggie_see_menu: "ดูเมนูวีแกนเต็ม",
    step1: "เลือกขนมปัง", step2: "ผักสด", step3: "แพตตี้จากพืช",
    step4: "ท็อปปิ้ง", step5: "ซอส", step6: "Mini Side ",

    // Branches
    branches_eyebrow: "หาสาขา",
    branches_h1: "สองเมือง", branches_h2: "ทีมเดียวกัน",
    branches_lead: "มาตรฐานครัวเดียวกัน ซอสแบตช์เดียวกัน บรรยากาศต่างกัน",
    branch_open: "เปิดวันนี้", branch_order: "สั่งอาหาร",
    branch_directions: "นำทาง", branch_parking: "ที่จอดรถ", branch_hours: "เวลาทำการ",

    // Merch
    merch_eyebrow: "เมอร์ช & ของที่ระลึก",
    merch_blurb: "เสื้อ หมวก และชุดซอสพกกลับบ้าน แวะรับที่สาขา หรือ LINE สำรองได้เลย",
    merch_enquire_label: "สอบถามสั่งซื้อ",
    merch_enquire_h: "ติดต่อเพื่อสั่งซื้อ",
    merch_enquire_body: "ช็อปออนไลน์ยังไม่เปิด ถ้าสนใจเมิร์ชชิ้นไหน LINE หาเราหรือโทรมาได้เลย มีทั้งสองสาขา",

    // Order / Contact
    order_eyebrow: "สั่งอาหาร & ติดต่อ",
    order_h: "สั่งได้ทันที",
    order_lead: "ส่งทุกอย่างผ่าน LINE OA วิธีที่เร็วที่สุดที่จะได้เบอร์เกอร์สดมาส่งที่โต๊ะหรือบ้าน เลือกสาขา ",
    order_via_line: "สั่งผ่าน LINE",
    order_delivery: "ช่องทางเดลิเวอรี่",
    ol_cnx_label: "OpenLink · เชียงใหม่", ol_cnx_sub: "ทุกช่องทางเดลิเวอรี่",
    ol_cr_label: "OpenLink · เชียงราย", ol_cr_sub: "ทุกช่องทางเดลิเวอรี่",
    email_cnx_label: "อีเมล · เชียงใหม่", email_cr_label: "อีเมล · เชียงราย",

    // Footer
    footer_copy: "เบอร์เกอร์คราฟต์ ทำสดทุกออเดอร์ เชียงใหม่ & เชียงราย แวะมาได้เลย กินด้วยกัน",
    footer_branches: "สาขา", footer_more: "เพิ่มเติม",
    footer_cnx: "เชียงใหม่ — ประตูท่าแพ", footer_cr: "เชียงราย — เจ็ดยอด",
    footer_hours: "เวลาทำการ & การเดินทาง", footer_groups: "จองสำหรับกลุ่ม",
    footer_merch: "เมิร์ช & ของที่ระลึก", footer_story: "เรื่องราวเรา",
    footer_reviews: "รีวิว", footer_contact: "สั่งอาหาร & ติดต่อ",
    footer_privacy: "นโยบายความเป็นส่วนตัว", footer_terms: "ข้อกำหนด",
    footer_top: "กลับด้านบน ↑",
    footer_copy_right: "© 2026 Burger X Burger · เชียงใหม่ & เชียงราย · สงวนลิขสิทธิ์",

    // Reviews
    reviews_eyebrow: "รีวิวลูกค้า",
    reviews_h1: "เสียงจาก", reviews_h2: "ลูกค้า",
  },
};

// ── Context ────────────────────────────────────────────────────────
const LangContext = React.createContext({ lang: "th", setLang: () => {}, t: (k) => k });

const LangProvider = ({ lang, setLang, children }) => {
  const t = (key) => STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key;
  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
};

const useLang = () => React.useContext(LangContext);

window.LangContext  = LangContext;
window.LangProvider = LangProvider;
window.useLang      = useLang;
