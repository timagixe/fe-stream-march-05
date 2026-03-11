import fs from "node:fs/promises";
import path from "node:path";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type FeatureRow = {
  feature: string;
  version: string;
  description: string;
  sources: string[];
};

function parseMarkdownTable(text: string): FeatureRow[] {
  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("|"));

  return lines.slice(2).map((line) => {
    const cells = line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());
    const [feature = "", version = "", description = "", sources = ""] = cells;

    return {
      feature: cleanMarkdownCell(feature),
      version: cleanMarkdownCell(version),
      description: cleanMarkdownCell(description),
      sources: extractUrls(sources),
    };
  });
}

function cleanMarkdownCell(value: string) {
  return value
    .replace(/cite.*?/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractUrls(value: string) {
  return Array.from(
    new Set(
      value.match(/https?:\/\/[^\s`|]+/g)?.map((url) => url.trim()) ?? [],
    ),
  );
}

function renderInlineCode(text: string) {
  return text
    .split(/(`[^`]+`)/g)
    .filter(Boolean)
    .map((part, index) => {
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code
            key={`${part}-${index}`}
            className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground"
          >
            {part.slice(1, -1)}
          </code>
        );
      }

      return <span key={`${part}-${index}`}>{part}</span>;
    });
}

function formatSourceLabel(url: string) {
  const { hostname, pathname } = new URL(url);
  return `${hostname}${pathname}`;
}

async function getFeatureRows() {
  const filePath = path.join(process.cwd(), "./docs/table-of-features.md");
  const content = await fs.readFile(filePath, "utf8");
  return parseMarkdownTable(content);
}

export default async function Page() {
  const rows = await getFeatureRows();

  return (
    <main className="min-h-[calc(100vh-97px)] bg-[linear-gradient(180deg,rgba(255,252,245,0.9),rgba(255,255,255,1)_24%,rgba(247,250,252,1)_100%)] px-6 py-10">
      <div className="mx-auto max-w-7xl space-y-10">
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
          <div className="space-y-2">
            <h3 className="text-2xl font-semibold tracking-tight">
              Feature Table
            </h3>
            <p className="text-sm text-muted-foreground">
              Rendered from{" "}
              <code className="font-mono">table-of-features.md</code>.
            </p>
          </div>

          <div className="rounded-2xl border border-border/70 bg-background/90 p-4 shadow-sm">
            <Table className="min-w-[1180px]">
              <TableCaption>
                React feature inventory synced from the repository markdown
                table.
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[24%]">Feature / API</TableHead>
                  <TableHead className="w-[10%]">Version introduced</TableHead>
                  <TableHead className="w-[41%]">
                    One-line description
                  </TableHead>
                  <TableHead className="w-[25%]">
                    Authoritative source links
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={`${row.feature}-${row.version}`}>
                    <TableCell className="whitespace-normal text-foreground">
                      <div className="font-medium leading-6">
                        {renderInlineCode(row.feature)}
                      </div>
                    </TableCell>
                    <TableCell className="whitespace-normal align-top font-mono text-[11px] text-muted-foreground">
                      {row.version}
                    </TableCell>
                    <TableCell className="whitespace-normal text-muted-foreground">
                      <div className="leading-6">
                        {renderInlineCode(row.description)}
                      </div>
                    </TableCell>
                    <TableCell className="whitespace-normal">
                      <div className="flex flex-col gap-2">
                        {row.sources.map((source) => (
                          <a
                            key={source}
                            href={source}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:text-primary/80"
                          >
                            {formatSourceLabel(source)}
                          </a>
                        ))}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>
      </div>
    </main>
  );
}
