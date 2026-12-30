// PORTFOLIO SECTIONS
// The portfolio page groups projects by these sections, in this order.
// Keep each section to its best 3 to 5 projects.
const SECTIONS = [
  { id: "products",   label: "Our products",         title: "Products we built and run",  intro: "Software we designed, built and still operate ourselves." },
  { id: "beauty",     label: "Beauty & wellness",    title: "Beauty, wellness and fitness", intro: "Salons, spas, clinics and gyms, built to turn visitors into bookings." },
  { id: "realestate", label: "Real estate & stays",  title: "Real estate and shortlets",  intro: "Listings, consultations and date-based booking for property and stays." },
  { id: "hair",       label: "Hair & fashion",       title: "Hair and fashion",           intro: "Shops where buyers see the stock, the sizes and the price, then order on WhatsApp." },
  { id: "food",       label: "Food & catering",      title: "Food and catering",          intro: "Menus that add up the order and send it to the kitchen's WhatsApp." },
  { id: "home",       label: "Home, health & trade", title: "Home, health and trade",     intro: "Catalogues, quotes and appointments for shops, clinics and suppliers." }
];

// PORTFOLIO PROJECTS
// To add a real project: copy one of the objects below, fill in your own details,
// drop screenshots into assets/img/portfolio/<folder>/, and add a case study page in
// case-studies/ (copy an existing one as a starting point).
//
// Fields:
//   image    - card image. A tall full-page screenshot works best: the card
//              scrolls through it on hover. Leave null for a placeholder tile.
//   liveUrl  - public link to the running site (shown as "Live site" on the card).
//   category - must be one of "Web", "Software", "Marketing".
//   section  - the id of one of the SECTIONS above.
//   concept  - true for a design concept made for a business that is not a client.
//              The card is labelled "Concept" and links to the concept site
//              instead of a case study. Never claim results for a concept.

const PROJECTS = [
  {
    title: "StakePilot",
    section: "products",
    category: "Software",
    description: "An AI sports and trading app: predictions on every football and NBA match with real SportyBet codes, plus forex and crypto signals.",
    image: "assets/img/portfolio/stakepilot/scroll.jpg",
    caseStudy: "case-studies/stakepilot.html",
    liveUrl: "https://www.stakepilot.pro"
  },
  {
    title: "KiqStat",
    section: "products",
    category: "Software",
    description: "A football prediction platform with live scores, a statistical model fitted on real matches, and a public track record.",
    image: "assets/img/portfolio/kiqstat/scroll.jpg",
    caseStudy: "case-studies/kiqstat.html",
    liveUrl: "https://www.kiqstat.app"
  },
  {
    title: "Urban Messiah Enterprise",
    section: "realestate",
    category: "Web",
    description: "A real estate consulting site with property listings, service pages, and a consultation booking flow.",
    image: "assets/img/portfolio/urbanmessiah/scroll.jpg",
    caseStudy: "case-studies/urban-messiah.html",
    liveUrl: "https://urban-messiah-enterprise.vercel.app"
  },
  {
    title: "Kachi The Realtor",
    section: "realestate",
    category: "Web",
    description: "A luxury real estate advisory site with a curated property portfolio and a private inquiry form.",
    image: "assets/img/portfolio/kachi/scroll.jpg",
    caseStudy: "case-studies/kachi-the-realtor.html",
    liveUrl: "https://kachi-the-realtor-sandy.vercel.app"
  },
  {
    title: "i-Fitness",
    section: "beauty",
    category: "Web",
    description: "A gym chain website with a location finder, membership plans, training programs, and a gear shop.",
    image: "assets/img/portfolio/ifitness/scroll.jpg",
    caseStudy: "case-studies/ifitness.html",
    liveUrl: "https://i-fitness-opal.vercel.app"
  },
  {
    title: "The Lush Beauty Bar",
    section: "beauty",
    category: "Web",
    description: "A salon website with a full service menu, a portfolio gallery, and client stories, built to drive bookings.",
    image: "assets/img/portfolio/lush/scroll.jpg",
    caseStudy: "case-studies/lush-beauty-bar.html",
    liveUrl: "https://the-lush-beauty-bar-beta.vercel.app"
  },
  {
    title: "Lash by Lynn",
    section: "beauty",
    category: "Web",
    description: "A single-page booking site for a lash, nail and skin studio, built fast and priced for a small business.",
    image: "assets/img/portfolio/lashbylynn/scroll.jpg",
    caseStudy: "case-studies/lash-by-lynn.html",
    liveUrl: "https://lash-by-lynn-2-tau.vercel.app"
  },
  {
    title: "Chatoyer Beauty Lounge",
    section: "beauty",
    category: "Web",
    description: "A warm, editorial site for a skin and beauty clinic, with treatments, pricing, client reviews and a booking call to action.",
    image: "assets/img/portfolio/chatoyer/scroll.jpg",
    caseStudy: "case-studies/chatoyer-beauty-lounge.html",
    liveUrl: "https://chatoyer-beauty-lounge-seven.vercel.app"
  },
  {
    title: "Sikka Spa",
    section: "beauty",
    category: "Web",
    description: "A calm, airy website for a private urban spa and salon in Abuja, built around its signature treatments and appointments.",
    image: "assets/img/portfolio/sikka/scroll.jpg",
    caseStudy: "case-studies/sikka-spa.html",
    liveUrl: "https://sikka-spa-henna.vercel.app"
  },
  {
    title: "Bo Hairs",
    section: "hair",
    category: "Web",
    concept: true,
    description: "A live stock list for a Lekki wig store, so buyers see what is available and order on WhatsApp.",
    image: "assets/img/portfolio/concepts/bo-hairs.jpg",
    liveUrl: "https://scaper-concept-bo-hairs.vercel.app"
  },
  {
    title: "Arabella Hair",
    section: "hair",
    category: "Web",
    concept: true,
    description: "A glueless wig shop with lengths, prices and same-day pick-up at the store.",
    image: "assets/img/portfolio/concepts/arabella-hair.jpg",
    liveUrl: "https://scaper-concept-arabella-hair.vercel.app"
  },
  {
    title: "Emmy Hair Place",
    section: "hair",
    category: "Web",
    concept: true,
    description: "A wig shop that shows each unit with its lengths and price, plus one-tap WhatsApp ordering.",
    image: "assets/img/portfolio/concepts/emmy-hair-place.jpg",
    liveUrl: "https://scaper-concept-emmy-hair-place.vercel.app"
  },
  {
    title: "Bawsty",
    section: "hair",
    category: "Web",
    concept: true,
    description: "A fashion store for fuller busts, with a fit finder that shows which dresses fit your size.",
    image: "assets/img/portfolio/concepts/bawsty.jpg",
    liveUrl: "https://scaper-concept-bawsty.vercel.app"
  },
  {
    title: "Sharon Kitchenn",
    section: "food",
    category: "Web",
    concept: true,
    description: "A food tray and bowl menu where customers build an order, see the total and send it to WhatsApp.",
    image: "assets/img/portfolio/concepts/sharon-kitchenn.jpg",
    liveUrl: "https://scaper-concept-sharon-kitchenn.vercel.app"
  },
  {
    title: "Healthdibles",
    section: "food",
    category: "Web",
    concept: true,
    description: "A healthy meals menu with allergens on every dish and ordering in three taps.",
    image: "assets/img/portfolio/concepts/healthdibles.jpg",
    liveUrl: "https://scaper-concept-healthdibles.vercel.app"
  },
  {
    title: "Kech Delight",
    section: "food",
    category: "Web",
    concept: true,
    description: "A bright shop for yogurt, parfait and granola, with a running order total.",
    image: "assets/img/portfolio/concepts/kech-delight.jpg",
    liveUrl: "https://scaper-concept-kech-delight.vercel.app"
  },
  {
    title: "Susha Comida",
    section: "food",
    category: "Web",
    concept: true,
    description: "A caterer's menu of bowls, trays and food boxes for daily, bulk and event orders.",
    image: "assets/img/portfolio/concepts/susha-comida.jpg",
    liveUrl: "https://scaper-concept-susha-comida.vercel.app"
  },
  {
    title: "Shortlets Sphere",
    section: "realestate",
    category: "Web",
    concept: true,
    description: "A luxury shortlet site with search by area and dates, confirmed on WhatsApp.",
    image: "assets/img/portfolio/concepts/shortlets-sphere.jpg",
    liveUrl: "https://scaper-concept-shortlets-sphere.vercel.app"
  },
  {
    title: "Eko ShortLets",
    section: "realestate",
    category: "Web",
    concept: true,
    description: "A shortlet booking page that shows the nightly rate and the total before guests message.",
    image: "assets/img/portfolio/concepts/eko-shortlets.jpg",
    liveUrl: "https://scaper-concept-eko-shortlets.vercel.app"
  },
  {
    title: "Chival Bathrooms",
    section: "home",
    category: "Web",
    concept: true,
    description: "A bathroom and plumbing catalogue where contractors build one quote list for the whole job.",
    image: "assets/img/portfolio/concepts/chival-bathrooms.jpg",
    liveUrl: "https://scaper-concept-chival-bathrooms.vercel.app"
  },
  {
    title: "PulpCare Dental",
    section: "home",
    category: "Web",
    concept: true,
    description: "A dental clinic site with treatments explained in plain words and a slot picker.",
    image: "assets/img/portfolio/concepts/pulpcare-dental.jpg",
    liveUrl: "https://scaper-concept-pulpcare-dental.vercel.app"
  },
  {
    title: "Avanny Home",
    section: "home",
    category: "Web",
    concept: true,
    description: "A kitchenware shop with every item priced and nationwide delivery up front.",
    image: "assets/img/portfolio/concepts/avanny-home.jpg",
    liveUrl: "https://scaper-concept-avanny-home.vercel.app"
  }
];
