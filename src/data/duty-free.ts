export type TasteItem = {
  name: string;
  oneLiner: string;
  type: "Food" | "Drink" | "Sweet";
  whereToTry: string;
  mapUrl: string;
  photo: string;
  source: string;
  lastVerified: string;
  curation: "picked" | "bot";
};

export type TakeHomeItem = {
  name: string;
  oneLiner: string;
  since: string;
  whereToBuy: string;
  mapUrl: string;
  packing: "Cabin" | "Checked bag" | "";
  photo: string;
  source: string;
  lastVerified: string;
  curation: "picked" | "bot";
};

export const TASTE: TasteItem[] = [
  {
    name: "Pastel de nata",
    oneLiner: "Custard tart with a crisp, flaky shell, best warm with cinnamon.",
    type: "Sweet",
    whereToTry: "Manteigaria or Nata Lisboa, Baixa",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=pastel+de+nata+Porto",
    photo: "/duty-free/pastel.jpg",
    source: "https://en.wikipedia.org/wiki/Pastel_de_nata",
    lastVerified: "2026-12",
    curation: "bot",
  },
  {
    name: "Francesinha",
    oneLiner: "Porto's signature sandwich, layered meats under melted cheese and a beer-tomato sauce.",
    type: "Food",
    whereToTry: "Café Santiago or Cufra, Baixa",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=francesinha+Porto",
    photo: "/duty-free/francesinha.jpg",
    source: "https://en.wikipedia.org/wiki/Francesinha",
    lastVerified: "2026-12",
    curation: "bot",
  },
  {
    name: "Vinho verde",
    oneLiner: "Young, fresh white wine from the north of Portugal.",
    type: "Drink",
    whereToTry: "Any good wine bar or restaurant in Porto",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=vinho+verde+Porto",
    photo: "/duty-free/vinho-verde.jpg",
    source: "https://en.wikipedia.org/wiki/Vinho_Verde",
    lastVerified: "2026-12",
    curation: "bot",
  },
];

export const TAKE_HOME: TakeHomeItem[] = [
  {
    name: "Seeds from Casa Hortícola",
    oneLiner: "Porto's oldest seed shop, open since 1921. Ask for Sementes de Portugal — native seeds collected in the wild — or rosemary, thyme and lavender.",
    since: "1921",
    whereToBuy: "Casa Hortícola, Rua Sá da Bandeira 304, Bolhão",
    mapUrl: "https://www.google.com/maps/place/Casa+Hort%C3%ADcola/@41.1497033,-8.6115696,726m/data=!3m1!1e3!4m10!1m2!2m1!1sporto+seed+store!3m6!1s0xd2464e527e1af77:0x3af963d5dfa75260!8m2!3d41.1488408!4d-8.6076822",
    packing: "Cabin",
    photo: "/duty-free/casa-horticola.jpg",
    source: "https://shopinporto.porto.pt/loja/casa-horticola/?lang=en",
    lastVerified: "2026-12",
    curation: "picked",
  },
  {
    name: "Claus Porto soaps",
    oneLiner: "Founded in Porto in 1887; packaging patterns and lettering inspired by Portuguese Belle Époque ceramics and azulejo tiles.",
    since: "1887",
    whereToBuy: "Flagship store, Rua das Flores 22",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Claus+Porto+Rua+das+Flores+22+Porto",
    packing: "Cabin",
    photo: "/duty-free/claus.jpg",
    source: "https://www.wallpaper.com/travel/portugal/porto/shops/claus-porto",
    lastVerified: "2026-12",
    curation: "bot",
  },
  {
    name: "Tawny Port (10 or 20 years)",
    oneLiner: "The classic bottle to bring home; buy at the Gaia cellars.",
    since: "",
    whereToBuy: "Port wine cellars in Vila Nova de Gaia",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=port+wine+cellar+Gaia",
    packing: "Checked bag",
    photo: "/duty-free/tawny-port.jpg",
    source: "https://en.wikipedia.org/wiki/Port_wine",
    lastVerified: "2026-12",
    curation: "bot",
  },
];
