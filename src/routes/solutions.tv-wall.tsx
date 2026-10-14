import { createFileRoute } from "@tanstack/react-router";
import { SolutionPage, solutionHead } from "@/components/site/SolutionPage";

export const Route = createFileRoute("/solutions/tv-wall")({
  head: solutionHead("tv-wall"),
  component: TvWallPage,
});

function TvWallPage() {
  return <SolutionPage slug="tv-wall" />;
}
