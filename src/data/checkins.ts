import type { CityEvent } from "@/data/events";

export type CheckIn = {
  name: string;
  handle: string;
  role: "Founder" | "Investor" | "Employee" | "Operator";
  org: string;
  when: string;
  quote: string;
  url: string;
  /** Captured when the check-in ages into history, for analytics. */
  shape?: "Advocate" | "Founder" | "Engineer" | "Investor";
  cluster?: string;
};

/** When this list was last refreshed from public posts. Not the site build. */
export const CHECKINS_UPDATED_AT = "2026-12-06T09:00:00+00:00";

export type Board = {
  now: CheckIn[];
  past: CheckIn[];
  events: CityEvent[];
  checkinsUpdatedAt: string;
};

/** Public posts on X. In town for Porto Tech Hub, 10 Nov 2026. */
export const IN_TOWN: CheckIn[] = [
  {
    name: "Krzysztof Cieślak",
    handle: "@k_cieslak",
    role: "Employee",
    org: "GitHub Next",
    when: "8 Nov 2026",
    quote:
      "Good afternoon Porto! I’m so happy to be back. On Tuesday I’ll speak at Porto Tech Hub about agentic collaborative environments and future of developer tools.",
    url: "https://x.com/k_cieslak/status/2119469429880954972",
  },
];

/** Earlier public posts about a Porto visit. */
export const HISTORY: CheckIn[] = [
  {
    name: "Nicolas Fränkel",
    handle: "@nicolas_frankel",
    role: "Employee",
    org: "GarmSol",
    when: "8 Nov 2026",
    quote:
      "I’m spending the week-end in Porto before Porto Tech Hub, and yesterday I went to my first Home Assistant meetup.",
    url: "https://x.com/nicolas_frankel/status/2119358990539010106",
  },
  {
    name: "Luke Tucker",
    handle: "@luketucker",
    role: "Investor",
    org: "Outshift",
    when: "Aug 2026",
    quote:
      "Awesome seeing an amazing friend, hacker, startup founder and CTO @0xacb in Porto last week!",
    url: "https://x.com/luketucker/status/2085561453512475002",
  },
  {
    name: "Rodolfo Melogli",
    handle: "@rmelogli",
    role: "Founder",
    org: "WooCommerce",
    when: "Nov 2025",
    quote:
      "On Nov 15 I’m flying to Porto for the sold-out WordPress Day for Ecommerce 2025, where I’ll also be speaking.",
    url: "https://x.com/rmelogli/status/1985709473399181423",
  },
  {
    name: "Ed Seidewitz",
    handle: "@seidewitz",
    role: "Operator",
    org: "Modelsward",
    when: "Feb 2025",
    quote: "Heading to Porto, Portugal, for the Modelsward 2025 conference.",
    url: "https://x.com/seidewitz/status/1894143028396175468",
  },
  {
    name: "Chain4Energy",
    handle: "@Chain4Energy",
    role: "Founder",
    org: "C4E",
    when: "Jun 2024",
    quote:
      "Our team has been participating in the IEEE MELECON 2024 in Porto. Our CEO @DSkrobacz just held a lecture on how DePIN revolutionizes energy.",
    url: "https://x.com/Chain4Energy/status/1805647426306416769",
  },
  {
    name: "Alina Yurenko",
    handle: "@alina_yurenko",
    role: "Employee",
    org: "Oracle",
    when: "Aug 2026",
    quote:
      "Happy to be back in Porto for @PortoTechHub 2026! I'll be speaking about building fast AI search and automation with @GraalVM.",
    url: "https://x.com/alina_yurenko/status/2087883053964169447",
  },
  {
    name: "Mete Atamel",
    handle: "@meteatamel",
    role: "Employee",
    org: "Google",
    when: "10 Nov 2026",
    quote: "Thanks to everyone who came to my Tour of Agent Protocols talk at @PortoTechHub Conference today!",
    url: "https://x.com/meteatamel/status/2120261539760607300",
  },
  {
    name: "Ben Lakoff",
    handle: "@benlakoff",
    role: "Investor",
    org: "BanklessVC",
    when: "May 2026",
    quote: "Catch you in Porto this week if you're at SIM Conference. DMs open.",
    url: "https://x.com/benlakoff/status/2054248430675935394",
  },
  {
    name: "Eddie Jaoude",
    handle: "@eddiejaoude",
    role: "Employee",
    org: "PayPal",
    when: "Sep 2026",
    quote: "Hello Porto. Who wants to geek out?",
    url: "https://x.com/eddiejaoude/status/2104306823742550104",
  },
  {
    name: "Andy McNamara",
    handle: "@andymac3d",
    role: "Operator",
    org: "Outpost",
    when: "Aug 2026",
    quote:
      "New t-shirt purchase whilst visiting Porto which I shall wear with ironic pride at my next AI panel or conference talk.",
    url: "https://x.com/andymac3d/status/2089783706055594361",
  },
  {
    name: "Stephen R. C. Hicks",
    handle: "@SRCHicks",
    role: "Operator",
    org: "NICON",
    when: "Sep 2026",
    quote: "I will be giving a talk in Porto, Portugal this coming week at NICON.",
    url: "https://x.com/SRCHicks/status/2098784735128440954",
  },
  {
    name: "Tiago Gonçalves",
    handle: "@GalvesTiago",
    role: "Employee",
    org: "Loka",
    when: "Sep 2026",
    quote: "I'll be taking the stage at the Sword AI Summit 2026 in Porto on October 3rd!",
    url: "https://x.com/GalvesTiago/status/2094815405697114297",
  },
];
