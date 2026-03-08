export default function Page() {
  return (
    <main className="min-h-[calc(100vh-97px)] px-6 py-10">
      <div className="mx-auto max-w-4xl space-y-10">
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
      </div>
    </main>
  );
}
