import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ARAI" },
      { name: "description", content: "ARAI" },
      { property: "og:title", content: "ARAI" },
      { property: "og:description", content: "ARAI" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background text-foreground">
      <h1 className="text-5xl font-semibold tracking-tight">ARAI</h1>
    </main>
  );
}
