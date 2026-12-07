import { createServerFn } from "@tanstack/react-start";
import type { Board } from "@/data/checkins";
import { loadBoard } from "@/lib/checkins.server";

export const getBoard = createServerFn({ method: "GET" }).handler(async (): Promise<Board> => {
  return loadBoard();
});
