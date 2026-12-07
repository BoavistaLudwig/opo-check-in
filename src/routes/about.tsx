import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/about-page";
import { asset } from "@/lib/base";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "OPO · About" },
      { name: "description", content: "How OPO works. A publication that reads public posts and lists startups, events and places in Porto." },
      { property: "og:title", content: "OPO · About" },
      { property: "og:description", content: "How OPO works. A publication that reads public posts and lists startups, events and places in Porto." },
      { property: "og:image", content: asset("/porto-old-town.jpg") },
      { name: "apple-mobile-web-app-title", content: "OPO About" },
    ],
  }),
  component: AboutPage,
});
