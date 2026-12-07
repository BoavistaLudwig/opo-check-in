import { createFileRoute } from "@tanstack/react-router";
import { WorkcationPage } from "@/components/workcation-page";
import { asset } from "@/lib/base";

export const Route = createFileRoute("/workcation")({
  head: () => ({
    meta: [
      { title: "Workcation in Porto: team offsites & family-friendly workations · OPO" },
      { name: "description", content: "Plan a team workcation in Porto. Coworking, cafés, escape rooms, team activities and event venues on one walkable map." },
      { property: "og:title", content: "Workcation in Porto · OPO" },
      { property: "og:description", content: "Plan a team workcation in Porto. Coworking, cafés, escape rooms, team activities and event venues on one walkable map." },
      { property: "og:image", content: asset("/porto-old-town.jpg") },
      { name: "apple-mobile-web-app-title", content: "OPO Workcation" },
    ],
  }),
  component: WorkcationPage,
});
