import { createFileRoute } from "@tanstack/react-router";
import { SolutionPage, solutionHead } from "@/components/site/SolutionPage";

export const Route = createFileRoute("/solutions/bedroom")({
  head: solutionHead("bedroom"),
  component: BedroomPage,
});

function BedroomPage() {
  return <SolutionPage slug="bedroom" />;
}
