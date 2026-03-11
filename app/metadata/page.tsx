import type { Metadata } from "next";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Metadata Tag Support",
  description: "Short guide to React 19 document metadata tag support.",
};

const exampleCode = `function BlogPost({ post }) {
  return (
    <article>
      <title>{post.title}</title>
      <meta name="description" content={post.summary} />
      <link rel="canonical" href={post.url} />

      <h1>{post.title}</h1>
      <p>{post.summary}</p>
    </article>
  );
}`;

const supportedTags = [
  {
    tag: "<title>",
    detail: "Can be rendered from any component and React hoists it into document head.",
  },
  {
    tag: "<meta>",
    detail: "Supports document metadata like description, author, keywords, and charset.",
  },
  {
    tag: "<link>",
    detail: "Supports related resources like canonical URLs, icons, and stylesheets.",
  },
];

const caveats = [
  "Render only one document <title> at a time. Multiple active titles lead to undefined browser and search engine behavior.",
  "For <meta>, item-level metadata with itemProp is not hoisted into document head.",
  "For <link rel=\"stylesheet\">, add precedence if you want React's stylesheet ordering and loading behavior.",
  "You may still want a metadata library when routes need layered overrides or framework-specific merging rules.",
];

export default function MetadataPage() {
  return (
    <main className="min-h-[calc(100vh-97px)] bg-[linear-gradient(180deg,rgba(239,246,255,0.92),rgba(255,255,255,1)_30%,rgba(248,250,252,1)_100%)] px-6 py-10">
      <div className="mx-auto max-w-5xl space-y-10">
        <section className="space-y-5">
          <Link
            href="/"
            className="inline-flex items-center text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Back to home
          </Link>

          <div className="space-y-4">
            <Badge
              variant="secondary"
              className="rounded-full border border-sky-200 bg-sky-100 px-3 py-1 text-sky-900"
            >
              React 19
            </Badge>
            <div className="space-y-3">
              <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                Metadata tag support
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
                React 19 lets page components render document metadata directly.
                Tags like <code className="font-mono">&lt;title&gt;</code>,{" "}
                <code className="font-mono">&lt;meta&gt;</code>, and{" "}
                <code className="font-mono">&lt;link&gt;</code> can live next to
                the UI they describe, and React hoists them into{" "}
                <code className="font-mono">&lt;head&gt;</code>.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {supportedTags.map((item) => (
            <Card key={item.tag} className="border-border/70 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-semibold">{item.tag}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">
                  {item.detail}
                </p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">How it looks in a component</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="overflow-x-auto rounded-2xl border border-sky-200 bg-sky-50 p-4 text-sm leading-6 text-sky-950">
                <code>{exampleCode}</code>
              </pre>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">What matters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>
                This replaces a lot of manual head management for simple cases
                and works across client-only apps, streaming SSR, and Server
                Components.
              </p>
              <p>
                The main benefit is composability: the component that owns the
                page content can also declare the metadata for that page.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">Caveats</h2>
          <div className="grid gap-3">
            {caveats.map((item) => (
              <Card key={item} size="sm" className="border-border/70 shadow-sm">
                <CardContent className="pt-3">
                  <p className="text-sm leading-6 text-muted-foreground">{item}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-border/70 bg-background/80 p-6 shadow-sm">
          <h2 className="text-xl font-semibold tracking-tight">Sources used</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Summarized from the local notes in{" "}
            <code className="font-mono">docs/metadata</code>, especially the
            React release note and the dedicated docs for{" "}
            <code className="font-mono">&lt;title&gt;</code>,{" "}
            <code className="font-mono">&lt;meta&gt;</code>, and{" "}
            <code className="font-mono">&lt;link&gt;</code>.
          </p>
        </section>
      </div>
    </main>
  );
}
