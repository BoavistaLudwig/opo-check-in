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
    name: "daTerra",
    oneLiner: "An all-you-can-eat vegan buffet, affordable and throughout Porto.",
    type: "Food",
    whereToTry: "Throughout Porto",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=daTerra+Baixa+Mouzinho+da+Silveira+249+Porto",
    photo: "/duty-free/daterra.jpg",
    source: "https://www.daterra.pt/",
    lastVerified: "2026-12",
    curation: "picked",
  },
  {
    name: "McDonald's",
    oneLiner: "The familiar one, when the team wants no surprises.",
    type: "Food",
    whereToTry: "Throughout Porto",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=McDonald%27s+Porto",
    photo: "/duty-free/mcdonalds.jpg",
    source: "https://www.mcdonalds.pt/",
    lastVerified: "2026-12",
    curation: "picked",
  },
  {
    name: "Burger King",
    oneLiner: "The other familiar one, for the same reason.",
    type: "Food",
    whereToTry: "Throughout Porto",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Burger+King+Porto",
    photo: "/duty-free/burgerking.jpg",
    source: "https://www.burgerking.pt/",
    lastVerified: "2026-12",
    curation: "picked",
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
    name: "Portuguese azulejos",
    oneLiner: "A small pack of painted tiles for the wall or a frame. Enough for artwork, not a whole room.",
    since: "",
    whereToBuy: "Prometeu Artesanato, Rua Mouzinho da Silveira 136",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Prometeu+Artesanato+Mouzinho+da+Silveira+Porto",
    packing: "Checked bag",
    photo: "/duty-free/azulejos.jpg",
    source: "https://portoporfavor.com/where-to-buy-tiles-porto/",
    lastVerified: "2026-12",
    curation: "picked",
  },
  {
    name: "Gazela Vinho Verde",
    oneLiner: "The classic supermarket green wine. Easy to find, normal price, and light enough to drink cold.",
    since: "",
    whereToBuy: "Any supermarket in Porto",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Gazela+vinho+verde+Porto",
    packing: "Checked bag",
    photo: "/duty-free/gazela.jpg",
    source: "https://portugalhandbook.com/how-much-does-wine-cost-in-portugal/",
    lastVerified: "2026-12",
    curation: "picked",
  },
];
