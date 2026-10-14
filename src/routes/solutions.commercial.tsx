import { createFileRoute } from "@tanstack/react-router";
import { SolutionPage, solutionHead } from "@/components/site/SolutionPage";

export const Route = createFileRoute("/solutions/commercial")({
  head: solutionHead("commercial"),
  component: CommercialPage,
});

function CommercialPage() {
  return <SolutionPage slug="commercial" />;
}
