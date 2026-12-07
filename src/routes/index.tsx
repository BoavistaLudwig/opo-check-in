import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckInPage } from "@/components/check-in-page";
import { asset } from "@/lib/base";
import { fallbackBoard, presentBoard } from "@/lib/board-file";
import type { Board } from "@/data/checkins";

export const Route = createFileRoute("/")({
  loader: () => fallbackBoard(),
  head: () => ({
    meta: [
      { title: "OPO · Check-In" },
      { name: "description", content: "Startup check-in for Porto. Founders, entrepreneurs, startup employees and investors, read from public posts on X." },
      { property: "og:title", content: "OPO · Check-In" },
      { property: "og:description", content: "Startup check-in for Porto. Founders, entrepreneurs, startup employees and investors, read from public posts on X." },
      { property: "og:image", content: asset("porto-old-town.jpg") },
      { name: "apple-mobile-web-app-title", content: "OPO Check-In" },
    ],
  }),
  component: Home,
});

function Home() {
  const seeded = Route.useLoaderData();
  const [board, setBoard] = useState<Board>(seeded);

  useEffect(() => {
    let cancel = false;
    fetch(asset("data/board.json"))
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const next = presentBoard(data);
        if (!cancel && next) setBoard(next);
      })
      .catch(() => {});
    return () => {
      cancel = true;
    };
  }, []);

  return <CheckInPage board={board} />;
}
