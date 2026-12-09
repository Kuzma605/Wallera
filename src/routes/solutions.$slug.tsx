import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { SolutionPage, solutionHeadFor } from "@/components/site/SolutionPage";
import { findSolution } from "@/data/content";

/** Страницы решений из src/data/content.ts без отдельного файла маршрута. */
export const Route = createFileRoute("/solutions/$slug")({
  loader: ({ params }) => {
    const solution = findSolution(params.slug);
    if (!solution) throw notFound();
    return { slug: solution.slug };
  },
  head: ({ params }) => {
    const s = findSolution(params.slug);
    if (!s) return { meta: [{ title: "Страница не найдена — WALLERA" }, { name: "robots", content: "noindex" }] };
    return solutionHeadFor(s);
  },
  notFoundComponent: () => (
    <div className="container-x py-32 text-center">
      <h1 className="display text-5xl">Решение не найдено</h1>
      <Button asChild className="mt-8"><Link to="/solutions">Все решения</Link></Button>
    </div>
  ),
  component: SolutionSlugPage,
});

function SolutionSlugPage() {
  const { slug } = Route.useLoaderData();
  return <SolutionPage slug={slug} />;
}
