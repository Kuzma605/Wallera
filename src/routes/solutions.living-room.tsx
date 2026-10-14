import { createFileRoute } from "@tanstack/react-router";
import { SolutionPage, solutionHead } from "@/components/site/SolutionPage";

export const Route = createFileRoute("/solutions/living-room")({
  head: solutionHead("living-room"),
  component: LivingRoomPage,
});

function LivingRoomPage() {
  return <SolutionPage slug="living-room" />;
}
