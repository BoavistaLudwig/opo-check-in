import { createFileRoute } from "@tanstack/react-router";
import { WorkcationPage } from "@/components/workcation-page";
import { asset } from "@/lib/base";

export const Route = createFileRoute("/workcation")({
  head: () => ({
    meta: [
      { title: "Work-Cation in Porto: team offsites & family-friendly workations · OPO" },
      { name: "description", content: "Plan a team work-cation in Porto. Coworking, cafés, escape rooms, team activities and event venues on one walkable map." },
      { property: "og:title", content: "Work-Cation in Porto · OPO" },
      { property: "og:description", content: "Plan a team work-cation in Porto. Coworking, cafés, escape rooms, team activities and event venues on one walkable map." },
      { property: "og:image", content: asset("/porto-old-town.jpg") },
      { name: "apple-mobile-web-app-title", content: "OPO Work-Cation" },
    ],
  }),
  component: WorkcationPage,
});
