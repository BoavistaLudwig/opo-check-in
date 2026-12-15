export type Startup = {
  name: string;
  oneLiner: string;
  sector: string;
  url: string;
  x?: string;
  source: string;
  lastVerified: string;
  curation: "picked" | "bot";
};

export type Investor = {
  name: string;
  stage: string;
  ticket: string;
  focus: string;
  leads: string;
  note: string;
  url: string;
  x?: string;
  source: string;
  lastVerified: string;
  curation: "picked" | "bot";
};

export type Venue = {
  name: string;
  area: string;
  address: string;
  seats: string;
  projector: string;
  sound: string;
  bestFor: string[];
  bookingUrl: string;
  note: string;
  image?: string;
  source: string;
  lastVerified: string;
  curation: "picked" | "bot";
};

export const STARTUPS: Startup[] = [
  {
    name: "Sword Health",
    oneLiner: "Digital physical therapy.",
    sector: "HEALTH",
    url: "https://swordhealth.com",
    source: "https://startupgenome.com/ecosystems/porto",
    lastVerified: "2026-12",
  curation: "bot",
  },
  {
    name: "Jscrambler",
    oneLiner: "JavaScript and client-side security.",
    sector: "SECURITY",
    url: "https://jscrambler.com",
    source: "https://startupgenome.com/ecosystems/porto",
    lastVerified: "2026-12",
  curation: "bot",
  },
  {
    name: "Infraspeak",
    oneLiner: "Maintenance management software.",
    sector: "SAAS",
    url: "https://infraspeak.com",
    source: "https://startupgenome.com/ecosystems/porto",
    lastVerified: "2026-12",
  curation: "bot",
  },
  {
    name: "B-Parts",
    oneLiner: "Marketplace for used car parts.",
    sector: "MARKETPLACE",
    url: "https://b-parts.com",
    source: "https://startupgenome.com/ecosystems/porto",
    lastVerified: "2026-12",
  curation: "bot",
  },
  {
    name: "Smartex",
    oneLiner: "AI fabric inspection for textile factories.",
    sector: "HARDWARE",
    url: "https://smartex.ai",
    source: "https://startupgenome.com/ecosystems/porto",
    lastVerified: "2026-12",
  curation: "bot",
  },
  {
    name: "Fibersail",
    oneLiner: "Sensor monitoring for wind turbine blades.",
    sector: "ENERGY",
    url: "https://fibersail.com",
    source: "https://startupgenome.com/ecosystems/porto",
    lastVerified: "2026-12",
  curation: "bot",
  },
  {
    name: "Tonic App",
    oneLiner: "Clinical app for doctors.",
    sector: "HEALTH",
    url: "https://tonicapp.com",
    source: "https://startupgenome.com/ecosystems/porto",
    lastVerified: "2026-12",
  curation: "bot",
  },
  {
    name: "Barkyn",
    oneLiner: "Dog food and pet health subscription.",
    sector: "CONSUMER",
    url: "https://barkyn.com",
    source: "https://startupgenome.com/ecosystems/porto",
    lastVerified: "2026-12",
  curation: "bot",
  },
  {
    name: "HUUB",
    oneLiner: "Supply-chain platform for fashion brands.",
    sector: "LOGISTICS",
    url: "https://huub.com",
    source: "https://startupgenome.com/ecosystems/porto",
    lastVerified: "2026-12",
  curation: "bot",
  },
];

export const INVESTORS: Investor[] = [
  {
    name: "Portugal Ventures",
    stage: "Pre-seed – Series A",
    ticket: "",
    focus: "Digital, Engineering & Industry, Life Sciences, Tourism",
    leads: "Co-invests",
    note: "Part of the Banco Português de Fomento group. Often co-invests alongside private VCs and business angels.",
    url: "https://www.portugalventures.pt",
    source: "https://crunchbase.com/organization/portugal-ventures",
    lastVerified: "2026-12",
  curation: "bot",
  },
  {
    name: "33N Ventures",
    stage: "Early",
    ticket: "€230k–€4.6M (converted)",
    focus: "Cybersecurity and infrastructure software",
    leads: "Yes",
    note: "Porto-based fund for early-stage cybersecurity and infrastructure software.",
    url: "https://www.33n.vc",
    source: "https://seedtable.com/investors-portugal",
    lastVerified: "2026-12",
  curation: "bot",
  },
  {
    name: "Porto Venture",
    stage: "Pre-seed, seed",
    ticket: "€250k – €2M",
    focus: "Cloud and SaaS",
    leads: "Co-invests",
    note: "Boutique VC that acts as a participating investor rather than a round leader. Across Italy, Spain and Portugal.",
    url: "https://www.portoventure.com",
    source: "https://hub.waveup.com/funds/porto-venture",
    lastVerified: "2026-12",
  curation: "bot",
  },
  {
    name: "Invicta Angels",
    stage: "Seed, early",
    ticket: "",
    focus: "Early-stage startups in the north of Portugal",
    leads: "Co-invests",
    note: "Angel association based in Porto and Matosinhos. About 50 business angels, many of them former founders and executives.",
    url: "https://www.invictaangels.pt",
    source: "https://www.hopohopo.io/investors/invicta-angels-associacao-de-investidores-early-stage-do-norte",
    lastVerified: "2026-12",
    curation: "bot",
  },
  {
    name: "COREangels Porto",
    stage: "Pre-seed, seed",
    ticket: "€50k–€100k",
    focus: "Startups in the center and north of Portugal addressing global markets",
    leads: "Yes",
    note: "Angel group investing €50k–€100k in coachable founders, with valuations below €5M. Led by David Alves and Pedro Bandeira.",
    url: "https://coreangels.com/angel-groups/porto",
    source: "https://coreangels.com/angel-groups/porto",
    lastVerified: "2026-12",
    curation: "bot",
  },
];

export const VENUES: Venue[] = [
  {
    name: "The Social Hub Porto",
    area: "Baixa / Aliados",
    address: "Praça de Dom João I 80",
    seats: "70+",
    projector: "Yes",
    sound: "Yes",
    bestFor: ["Talk", "Networking", "Workshop"],
    bookingUrl: "https://www.thesocialhub.co/porto/meetings-and-events/",
    note: "Multiple flexible rooms (30–70), amphitheatre for larger groups, rooftop up to 60. Full AV, catering, hotel + cowork. Community-led, easy for founders and dev advocates.",
    image: "/venues/socialhub.jpg",
    source: "https://www.thesocialhub.co/porto/meetings-and-events/",
    lastVerified: "2026-12",
    curation: "bot",
  },
  {
    name: "42 Porto",
    area: "Praça do Marquês / Latino Coelho",
    address: "Rua Latino Coelho 85",
    seats: "80+",
    projector: "Yes",
    sound: "Yes",
    bestFor: ["Workshop", "Hackathon", "Talk"],
    bookingUrl: "https://www.42porto.com/",
    note: "Moved from Rua da Picaria to Latino Coelho 85 (near Praça do Marquês) in late October 2026. Lounge and workshop spaces with high-tech clusters. Ideal for hackathons, industry meetups and workshops. Contact via website for rental.",
    image: "/venues/42porto.jpg",
    source: "https://www.savills.pt/noticias-e-research/noticias-da-savills/396861/42-portugal-cresce-no-porto-e-muda-de-instalacoes-com-a-savills",
    lastVerified: "2026-12",
    curation: "bot",
  },
  {
    name: "Porto Innovation Hub",
    area: "Baixa / Tito Fontes",
    address: "Largo do Dr. Tito Fontes 15",
    seats: "60",
    projector: "Yes",
    sound: "Yes",
    bestFor: ["Talk", "Workshop", "Networking"],
    bookingUrl: "https://portoinnovationhub.pt/",
    note: "Municipal innovation hub with 2 auditoriums, 3 meeting rooms and coworking. Free for non-profits aligned with innovation/tech mission. Hosts frequent tech meetups.",
    image: "/venues/pih.jpg",
    source: "https://portoinnovationhub.pt/",
    lastVerified: "2026-12",
    curation: "bot",
  },
  {
    name: "Café Casa da Música",
    area: "Boavista",
    address: "Avenida da Boavista 604",
    seats: "60",
    projector: "",
    sound: "",
    bestFor: ["Networking", "Talk"],
    bookingUrl: "https://www.google.com/maps/place/Caf%C3%A9+Casa+da+Musica/@41.1586288,-8.6309842",
    note: "Laptop-friendly café beside the concert hall. Also works as a casual meetup space for smaller groups.",
    image: "/casa-musica.jpg",
    source: "https://www.google.com/maps/place/Caf%C3%A9+Casa+da+Musica",
    lastVerified: "2026-12",
    curation: "bot",
  },
  {
    name: "Synergy Hub",
    area: "Bonfim",
    address: "Avenida Fernão de Magalhães 613",
    seats: "60",
    projector: "Yes",
    sound: "Yes",
    bestFor: ["Talk", "Workshop", "Networking"],
    bookingUrl: "https://hub.synergy-porto.com/en/event-and-conference-space/",
    note: "70m² room + private 75m² garden. Full AV, 10Gbps internet, air con, team on site, cleaning included. Catering available. From €175 full day. Plug-and-play for meetups up to 60.",
    image: "/venues/synergy.jpg",
    source: "https://hub.synergy-porto.com/en/event-and-conference-space/",
    lastVerified: "2026-12",
    curation: "bot",
  },
  {
    name: "Fisga Warehouse",
    area: "Bonfim",
    address: "Rua de Santos Pousada 826",
    seats: "100",
    projector: "Yes",
    sound: "Yes",
    bestFor: ["Talk", "Workshop", "Networking"],
    bookingUrl: "https://www.fisga.space/en/event-venues/arena",
    note: "Arena up to 100, studios up to 30. Industrial creative space with AV, high-speed WiFi, kitchen, patio, technical support. Frequently hosts community events. From €125/day.",
    image: "/venues/fisga.jpg",
    source: "https://www.fisga.space/en/event-venues/arena",
    lastVerified: "2026-12",
    curation: "bot",
  },
  {
    name: "NOLA 2.0",
    area: "Bolhão",
    address: "Rua do Bolhão 124",
    seats: "40",
    projector: "",
    sound: "",
    bestFor: ["Networking", "Workshop"],
    bookingUrl: "https://nola.com.pt/nola-2-0-porto-en",
    note: "Upper floor event/workshop room with fully equipped kitchen. Central near Bolhão Market. Hosts recent tech/AI meetups (The Build Room, Coffee & AI).",
    image: "/venues/nola.jpg",
    source: "https://nola.com.pt/nola-2-0-porto-en",
    lastVerified: "2026-12",
    curation: "bot",
  },
  {
    name: "LOOK.Sharp Cafe",
    area: "Historic center near Sé",
    address: "Rua Cimo de Vila 41",
    seats: "30",
    projector: "",
    sound: "",
    bestFor: ["Networking", "Presentation"],
    bookingUrl: "https://www.meetup.com/looksharp/",
    note: "Cafe coworking and event space in the historic center. Hosts regular presentations, discussions, board games and networking. Casual plug-and-play vibe with food and drinks. Contact via Meetup or on site.",
    image: "/venues/looksharp.jpg",
    source: "https://www.meetup.com/looksharp/",
    lastVerified: "2026-12",
    curation: "bot",
  },
  {
    name: "A Fábrica da Picaria",
    area: "Historic center / Picaria",
    address: "Rua da Picaria 72",
    seats: "",
    projector: "",
    sound: "",
    bestFor: ["Networking"],
    bookingUrl: "https://afabricadapicaria.pt/en/",
    note: "Craft brewpub in the heart of Porto. Regular host of Porto Future Tech casual networking. Perfect for after-work beer-and-talk sessions. Contact via phone or site.",
    image: "/venues/fabrica.jpg",
    source: "https://afabricadapicaria.pt/en/",
    lastVerified: "2026-12",
    curation: "bot",
  },
  {
    name: "DeHouse Península",
    area: "Boavista / Praça do Bom Sucesso",
    address: "Praça do Bom Sucesso 159",
    seats: "40 seats",
    projector: "Yes",
    sound: "",
    bestFor: ["Talk", "Workshop", "Networking"],
    bookingUrl: "https://dehousecommunity.com/peninsula/",
    note: "Events room in the Península Boutique Center coworking. Bookable half or full day. Hosted AI Engineering Porto #2 on 3 Dec 2026.",
    image: "/venues/dehouse-peninsula.jpg",
    source: "https://dehousecommunity.com/peninsula/",
    lastVerified: "2026-12",
    curation: "bot",
  },
  {
    name: "Founders Founders",
    area: "Campanhã",
    address: "Rua de Godim 389",
    seats: "70 seats",
    projector: "Yes",
    sound: "Yes",
    bestFor: ["Talk", "Workshop", "Networking"],
    bookingUrl: "https://www.founders-founders.com/services/book-spaces/",
    note: "Startup hub with a 70-seat auditorium and four 12-seat meeting rooms. AV kit, Wi-Fi and catering. Hosted Builders Camp IRL on 17 Dec 2026.",
    image: "/venues/founders-founders.jpg",
    source: "https://www.founders-founders.com/services/book-spaces/",
    lastVerified: "2026-12",
    curation: "bot",
  },
];

