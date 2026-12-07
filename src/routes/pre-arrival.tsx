import { createFileRoute } from "@tanstack/react-router";
import { PreArrivalPage } from "@/components/pre-arrival-page";
import { asset } from "@/lib/base";

export const Route = createFileRoute("/pre-arrival")({
  head: () => ({
    meta: [
      { title: "OPO · Pre-Arrival" },
      { name: "description", content: "Startups, investors, organizers and venues in Porto. Know who's building, who's hosting and where to meet before you land." },
      { property: "og:title", content: "OPO · Pre-Arrival" },
      { property: "og:description", content: "Startups, investors, organizers and venues in Porto. Know who's building, who's hosting and where to meet before you land." },
      { property: "og:image", content: asset("/porto-old-town.jpg") },
      { name: "apple-mobile-web-app-title", content: "OPO Pre-Arrival" },
    ],
  }),
  component: PreArrivalPage,
});
