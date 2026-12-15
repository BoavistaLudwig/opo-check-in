export type OrganizerEvent = {
  date: string;
  name: string;
  venue: string;
  url: string;
};

export type OrganizerPerson = {
  name: string;
  role: string;
  x?: string;
};

export type Organizer = {
  name: string;
  oneLiner: string;
  categories: string[];
  cadence: string;
  usualVenue: string;
  platform: string;
  people: OrganizerPerson[];
  contactUrl: string;
  events: OrganizerEvent[];
  source: string;
  lastVerified: string;
  status: "ACTIVE" | "QUIET";
  curation: "picked" | "bot";
};

export const ORGANIZERS: Organizer[] = [
  {
    name: "Pixelmatters",
    oneLiner:
      "Digital product studio running the AI Show & Tell series and Coworking Builders Days; founding partner of Porto AI Week.",
    categories: ["AI", "TECH"],
    cadence: "Irregular",
    usualVenue: "Pixelmatters, Av. dos Aliados 168",
    platform: "Luma",
    people: [],
    contactUrl: "https://luma.com/ai-show-and-tell-porto-july2026",
    events: [
      {
        date: "2026-11-25",
        name: "AI Show & Tell #4",
        venue: "Pixelmatters",
        url: "https://x.com/pixelmatters_/status/2123058003511480762",
      },
      {
        date: "2026-09-16",
        name: "AI Show & Tell #3 + Coworking Day",
        venue: "Pixelmatters",
        url: "https://luma.com/ljhwdppc",
      },
      {
        date: "2026-07-01",
        name: "AI Show & Tell #2",
        venue: "Pixelmatters",
        url: "https://luma.com/ai-show-and-tell-porto-july2026",
      },
    ],
    source: "https://luma.com/ljhwdppc",
    lastVerified: "2026-12",
    status: "ACTIVE",
    curation: "bot",
  },
  {
    name: "UPTEC",
    oneLiner:
      "University of Porto science and technology park. Runs Community Gatherings and Cheers welcome events for new startups.",
    categories: ["STARTUP", "NETWORKING"],
    cadence: "Irregular",
    usualVenue: "UPTEC Baixa or Asprela",
    platform: "Eventbrite",
    people: [],
    contactUrl: "https://uptec.up.pt/",
    events: [
      {
        date: "2026-09-17",
        name: "Cheers Baixa",
        venue: "UPTEC Baixa",
        url: "https://www.agenda-porto.pt/en/evento/cheers-baixa/",
      },
      {
        date: "2026-07-22",
        name: "Community Gathering: Sustainability Edition",
        venue: "UPTEC Baixa",
        url: "https://uptec.up.pt/en/events/agenda/community-gathering-sustainability-edition-2026",
      },
      {
        date: "2026-04-08",
        name: "Cheers UPTEC Asprela I",
        venue: "UPTEC Asprela I",
        url: "https://www.meetup.com/351-the-portuguese-startup-association/events/313831045/",
      },
    ],
    source: "https://uptec.up.pt/?p=17101",
    lastVerified: "2026-12",
    status: "ACTIVE",
    curation: "bot",
  },
  {
    name: "Porto AI Builders",
    oneLiner: "Weekly meetup for people shipping with AI in Porto, usually on Wednesdays at The Social Hub.",
    categories: ["AI", "TECH"],
    cadence: "Weekly",
    usualVenue: "The Social Hub Porto",
    platform: "Luma",
    people: [
      { name: "Nuno Reis", role: "Host" },
      { name: "André Oliveira", role: "Host" },
    ],
    contactUrl: "https://luma.com/85mx3a2p",
    events: [
      {
        date: "2026-11-04",
        name: "AI Growth Night",
        venue: "The Social Hub Porto",
        url: "https://luma.com/85mx3a2p",
      },
    ],
    source: "https://luma.com/85mx3a2p",
    lastVerified: "2026-12",
    status: "ACTIVE",
    curation: "bot",
  },
  {
    name: "W35",
    oneLiner: "Community for first-time and young women founders. Hosts launch events and networking in Porto.",
    categories: ["STARTUP", "NETWORKING"],
    cadence: "Irregular",
    usualVenue: "ANJE",
    platform: "Luma",
    people: [
      { name: "Beatriz Almeida", role: "Host" },
    ],
    contactUrl: "https://luma.com/jl6j7zju",
    events: [
      {
        date: "2026-04-22",
        name: "W35: Launch Event",
        venue: "ANJE, Porto",
        url: "https://luma.com/jl6j7zju",
      },
    ],
    source: "https://luma.com/jl6j7zju",
    lastVerified: "2026-12",
    status: "ACTIVE",
    curation: "bot",
  },
  {
    name: "Startup Portugal Hangouts",
    oneLiner: "Monthly founder hangout in Porto, run by the national startup association.",
    categories: ["STARTUP", "FOUNDERS", "NETWORKING"],
    cadence: "Monthly",
    usualVenue: "Workin Porto",
    platform: "Luma",
    people: [],
    contactUrl: "https://luma.com/StartupPortugal",
    events: [
      {
        date: "2026-11-25",
        name: "Hangout #57",
        venue: "Workin Porto",
        url: "https://luma.com/StartupPortugal",
      },
      {
        date: "2026-10-28",
        name: "Hangout #56",
        venue: "Workin Porto",
        url: "https://luma.com/StartupPortugal",
      },
    ],
    source: "https://luma.com/StartupPortugal",
    lastVerified: "2026-12",
    status: "ACTIVE",
    curation: "bot",
  },
  {
    name: "ProductTank Porto",
    oneLiner: "Mind the Product chapter for product managers, with talks at rotating host companies.",
    categories: ["TECH", "NETWORKING"],
    cadence: "Monthly",
    usualVenue: "Pixelmatters, Mindera, Zühlke",
    platform: "Meetup",
    people: [],
    contactUrl: "https://www.meetup.com/producttank-porto/",
    events: [
      {
        date: "2026-12-03",
        name: "Money Stories",
        venue: "Porto",
        url: "https://www.meetup.com/producttank-porto/",
      },
      {
        date: "2026-11-05",
        name: "Storytelling Superpowers",
        venue: "Porto",
        url: "https://www.meetup.com/producttank-porto/",
      },
    ],
    source: "https://www.meetup.com/producttank-porto/",
    lastVerified: "2026-12",
    status: "ACTIVE",
    curation: "bot",
  },
];
