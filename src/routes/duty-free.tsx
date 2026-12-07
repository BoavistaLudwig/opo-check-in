import { createFileRoute } from "@tanstack/react-router";
import { DutyFreePage } from "@/components/duty-free-page";
import { asset } from "@/lib/base";

export const Route = createFileRoute("/duty-free")({
  head: () => ({
    meta: [
      { title: "OPO · Duty Free" },
      { name: "description", content: "What to taste and what to take home from Porto. Local food, drinks and shops worth bringing back." },
      { property: "og:title", content: "OPO · Duty Free" },
      { property: "og:description", content: "What to taste and what to take home from Porto. Local food, drinks and shops worth bringing back." },
      { property: "og:image", content: asset("/porto-old-town.jpg") },
      { name: "apple-mobile-web-app-title", content: "OPO Duty Free" },
    ],
  }),
  component: DutyFreePage,
});
