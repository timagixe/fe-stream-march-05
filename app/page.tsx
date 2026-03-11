import Link from "next/link";

import { APP_PAGES } from "@/lib/pages";

export default function Page() {
  return (
    <main className="min-h-[calc(100vh-97px)] bg-[linear-gradient(180deg,rgba(255,252,245,0.9),rgba(255,255,255,1)_24%,rgba(247,250,252,1)_100%)] px-6 py-10">
      <div className="mx-auto max-w-5xl space-y-10">
        <section className="space-y-4">
          <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            Speech topic
          </span>
          <h2 className="text-4xl font-semibold tracking-tight text-balance">
            Latest React features, best practices, and the caveats that matter
            in real apps
          </h2>
          <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
            This session focuses on what changed recently in React, how those
            APIs fit into production code, and where teams usually make the
            wrong tradeoffs when adopting them too quickly.
          </p>
        </section>

        <section className="space-y-4">
          <h3 className="text-2xl font-semibold tracking-tight">Pages</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {APP_PAGES.filter((page) => page.href !== "/").map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="rounded-2xl border border-border/70 bg-background/80 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <p className="text-lg font-medium text-foreground">{page.title}</p>
                <p className="mt-2 text-sm text-muted-foreground">{page.href}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
