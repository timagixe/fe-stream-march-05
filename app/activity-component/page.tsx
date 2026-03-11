"use client";

import Link from "next/link";
import { Sandpack } from "@codesandbox/sandpack-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const tabsExample = `import { Activity, useState } from "react";

function TabButton({ isActive, children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "8px 12px",
        borderRadius: 999,
        border: "1px solid #d6d3d1",
        background: isActive ? "#f59e0b" : "#fff",
        color: isActive ? "#1c1917" : "#44403c",
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}

function Inbox() {
  return (
    <div>
      <h3 style={{ marginTop: 0 }}>Inbox</h3>
      <p style={{ color: "#57534e" }}>
        Switch away and come back. The draft on the other tab stays intact.
      </p>
    </div>
  );
}

function Compose() {
  return (
    <div>
      <h3 style={{ marginTop: 0 }}>Compose message</h3>
      <textarea
        placeholder="Write a draft..."
        style={{
          width: "100%",
          minHeight: 140,
          padding: 12,
          borderRadius: 12,
          border: "1px solid #d6d3d1",
          resize: "vertical",
        }}
      />
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("inbox");

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, color: "#1c1917" }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <TabButton isActive={tab === "inbox"} onClick={() => setTab("inbox")}>
          Inbox
        </TabButton>
        <TabButton isActive={tab === "compose"} onClick={() => setTab("compose")}>
          Compose
        </TabButton>
      </div>

      <div
        style={{
          border: "1px solid #e7e5e4",
          borderRadius: 16,
          padding: 16,
          background: "#fffbeb",
        }}
      >
        <Activity mode={tab === "inbox" ? "visible" : "hidden"}>
          <Inbox />
        </Activity>
        <Activity mode={tab === "compose" ? "visible" : "hidden"}>
          <Compose />
        </Activity>
      </div>
    </div>
  );
}
`;

const preloadExample = `import { Activity, Suspense, useState } from "react";

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function createProductsResource() {
  let status = "pending";
  let result;

  const promise = wait(1200).then(() => {
    status = "success";
    result = ["Starter plan", "Growth plan", "Enterprise plan"];
  });

  return {
    read() {
      if (status === "pending") {
        throw promise;
      }

      return result;
    },
  };
}

const productsResource = createProductsResource();

function ProductsStep() {
  const plans = productsResource.read();

  return (
    <div>
      <h3 style={{ marginTop: 0 }}>Step 2: Choose products</h3>
      <p style={{ color: "#57534e" }}>
        This step finished loading before you navigated to it.
      </p>
      <ul>
        {plans.map((plan) => (
          <li key={plan}>{plan}</li>
        ))}
      </ul>
    </div>
  );
}

function ProductsStepShell() {
  return (
    <Suspense
      fallback={
        <p style={{ margin: 0, color: "#57534e" }}>
          Preparing product step in the background...
        </p>
      }
    >
      <ProductsStep />
    </Suspense>
  );
}

function DetailsStep() {
  return (
    <div>
      <h3 style={{ marginTop: 0 }}>Step 1: Company details</h3>
      <label style={{ display: "block", marginBottom: 12 }}>
        Company name
        <input
          defaultValue="Northwind"
          style={{
            display: "block",
            width: "100%",
            marginTop: 8,
            padding: 10,
            borderRadius: 12,
            border: "1px solid #d6d3d1",
          }}
        />
      </label>
      <p style={{ color: "#78716c" }}>
        Activity keeps Step 2 mounted, and Suspense starts its async render work
        before the user gets there.
      </p>
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState(1);

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, color: "#1c1917" }}>
      <button
        onClick={() => setStep(step === 1 ? 2 : 1)}
        style={{
          marginBottom: 16,
          padding: "10px 14px",
          borderRadius: 12,
          border: "none",
          background: "#0f766e",
          color: "white",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        Go to step {step === 1 ? 2 : 1}
      </button>

      <div
        style={{
          border: "1px solid #d1fae5",
          background: "#ecfdf5",
          borderRadius: 16,
          padding: 16,
        }}
      >
        <Activity mode={step === 1 ? "visible" : "hidden"}>
          <DetailsStep />
        </Activity>
        <Activity mode={step === 2 ? "visible" : "hidden"}>
          <ProductsStepShell />
        </Activity>
      </div>
    </div>
  );
}
`;

const videoPreloadExample = `import { Activity, useEffect, useRef, useState } from "react";

const MOVIE = {
  title: "Big Buck Bunny",
  videoUrl:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
};

function useAutoplay(showTrailer, videoRef) {
  useEffect(() => {
    const video = videoRef.current;
    if (!(video instanceof HTMLVideoElement)) return;

    if (!showTrailer) {
      video.pause();
      return;
    }

    video.volume = 1;
    void video.play();

    return () => {
      video.pause();
    };
  }, [showTrailer, videoRef]);
}

function MovieTrailer({ movie }) {
  const [showTrailer, setShowTrailer] = useState(false);
  const videoRef = useRef(null);

  useAutoplay(showTrailer, videoRef);

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, color: "#1c1917" }}>
      <button
        onClick={() => setShowTrailer((value) => !value)}
        style={{
          marginBottom: 16,
          padding: "10px 14px",
          borderRadius: 12,
          border: "none",
          background: "#2563eb",
          color: "white",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        {showTrailer ? "Hide trailer" : "Watch trailer"}
      </button>

      <p style={{ color: "#57534e" }}>
        The video stays mounted while hidden, so <code>preload="auto"</code> can
        fetch media before the trailer is shown.
      </p>

      <Activity mode={showTrailer ? "visible" : "hidden"}>
        <div style={{ overflow: "hidden", borderRadius: 16 }}>
          <video
            ref={videoRef}
            src={movie.videoUrl}
            title={movie.title}
            loop
            controls
            preload="auto"
            style={{
              width: "100%",
              maxWidth: 720,
              borderRadius: 16,
              border: "1px solid #cbd5e1",
              background: "#e2e8f0",
            }}
          />
        </div>
      </Activity>
    </div>
  );
}

export default function App() {
  return <MovieTrailer movie={MOVIE} />;
}
`;

const wrongResetExample = `import { Activity, useState } from "react";

function DraftForm() {
  return (
    <div style={{ marginTop: 16 }}>
      <label style={{ display: "block", marginBottom: 12 }}>
        Subject
        <input
          placeholder="Quarterly update"
          style={{
            display: "block",
            width: "100%",
            marginTop: 8,
            padding: 10,
            borderRadius: 12,
            border: "1px solid #d6d3d1",
          }}
        />
      </label>
      <label style={{ display: "block" }}>
        Notes
        <textarea
          placeholder="This should reset when the dialog is reopened, but it won't."
          style={{
            display: "block",
            width: "100%",
            minHeight: 120,
            marginTop: 8,
            padding: 10,
            borderRadius: 12,
            border: "1px solid #d6d3d1",
          }}
        />
      </label>
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, color: "#1c1917" }}>
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          padding: "10px 14px",
          borderRadius: 12,
          border: "none",
          background: "#dc2626",
          color: "white",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        {open ? "Close composer" : "Open composer"}
      </button>

      <Activity mode={open ? "visible" : "hidden"}>
        <div
          style={{
            marginTop: 16,
            border: "1px solid #fecaca",
            background: "#fef2f2",
            borderRadius: 16,
            padding: 16,
          }}
        >
          <h3 style={{ marginTop: 0 }}>Wrong fit for Activity</h3>
          <p style={{ color: "#7f1d1d" }}>
            Close and reopen this panel. The draft is preserved, but this UI often
            should start fresh for each new message.
          </p>
          <DraftForm />
        </div>
      </Activity>
    </div>
  );
}
`;

const wrongEffectsExample = `import { Activity, useEffect, useState } from "react";

function PresenceFeed() {
  const [ticks, setTicks] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTicks((value) => value + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        marginTop: 16,
        borderRadius: 16,
        border: "1px solid #cbd5e1",
        background: "#f8fafc",
        padding: 16,
      }}
    >
      <h3 style={{ marginTop: 0 }}>Live updates</h3>
      <p>This counter depends on an Effect.</p>
      <p style={{ fontSize: 28, fontWeight: 700, marginBottom: 0 }}>{ticks}</p>
    </div>
  );
}

export default function App() {
  const [visible, setVisible] = useState(true);

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, color: "#1c1917" }}>
      <button
        onClick={() => setVisible((value) => !value)}
        style={{
          padding: "10px 14px",
          borderRadius: 12,
          border: "none",
          background: "#7c3aed",
          color: "white",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        {visible ? "Hide feed" : "Show feed"}
      </button>

      <p style={{ color: "#57534e" }}>
        Hide the panel for a few seconds, then show it again. The counter pauses
        while hidden because Activity cleans up Effects.
      </p>

      <Activity mode={visible ? "visible" : "hidden"}>
        <PresenceFeed />
      </Activity>
    </div>
  );
}
`;

type SandpackCardProps = {
  title: string;
  description: string;
  code: string;
  tone?: "default" | "good" | "bad";
  height?: number;
};

function SandpackCard({
  title,
  description,
  code,
  tone = "default",
  height = 380,
}: SandpackCardProps) {
  const toneClassName =
    tone === "good"
      ? "border-emerald-200 bg-emerald-50/70"
      : tone === "bad"
        ? "border-rose-200 bg-rose-50/70"
        : "border-amber-200 bg-amber-50/70";

  return (
    <Card className={`overflow-hidden border ${toneClassName}`}>
      <CardHeader className="gap-3">
        <CardTitle className="text-xl">{title}</CardTitle>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </CardHeader>
      <CardContent>
        <div className="overflow-hidden rounded-2xl border border-black/10">
          <Sandpack
            template="react"
            files={{
              "/App.js": code,
            }}
            customSetup={{
              dependencies: { react: "19.2.4", "react-dom": "19.2.4" },
            }}
            options={{
              showLineNumbers: true,
              editorHeight: height,
              showNavigator: true,
            }}
            theme="light"
          />
        </div>
      </CardContent>
    </Card>
  );
}

function PrincipleCard({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <Card className="border-border/70 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-6 text-muted-foreground">{body}</p>
      </CardContent>
    </Card>
  );
}

export default function ActivityComponentPage() {
  return (
    <main className="min-h-[calc(100vh-97px)] bg-[linear-gradient(180deg,rgba(255,251,235,0.85),rgba(255,255,255,1)_28%,rgba(250,250,249,1)_100%)] px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-12">
        <section className="space-y-6">
          <Link
            href="/"
            className="inline-flex items-center text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Back to home
          </Link>

          <div className="space-y-4">
            <Badge
              variant="secondary"
              className="rounded-full border border-amber-200 bg-amber-100 px-3 py-1 text-amber-900"
            >
              React 19.2 guide
            </Badge>
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Activity component
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
              <code className="rounded bg-background px-1.5 py-0.5 font-mono text-sm">
                &lt;Activity&gt;
              </code>{" "}
              lets you hide a subtree without throwing away its UI state. It is
              for interfaces that are temporarily out of view but likely to come
              back soon: tabs, sidebars, multi-step flows, and preloaded UI.
            </p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <PrincipleCard
            title="Hide, do not discard"
            body="When Activity switches to hidden mode, React visually hides the subtree but preserves its state and DOM so the UI can come back as the user left it."
          />
          <PrincipleCard
            title="Effects are cleaned up"
            body="Hidden Activities do not keep subscriptions and Effects running. React cleans them up while hidden, then recreates them when visible again."
          />
          <PrincipleCard
            title="Background priority"
            body="Hidden content can still receive updates from props or state, but React treats that work as lower priority than visible UI."
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">What it is for</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
              <p>
                The mental model is not &quot;conditional rendering with nicer
                syntax&quot;. It is &quot;put this UI to sleep and wake it up
                later&quot;.
              </p>
              <p>
                That makes Activity useful when remounting would be annoying or
                expensive: lost drafts, collapsed panels resetting, media that
                should stay in the DOM, or a step you want to prepare before the
                user gets there.
              </p>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 font-mono text-sm text-amber-950">
                {`import { Activity } from "react";

<Activity mode={isVisible ? "visible" : "hidden"}>
  <Sidebar />
</Activity>`}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Core rules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>
                Use <code className="font-mono">mode=&quot;visible&quot;</code>{" "}
                or <code className="font-mono">mode=&quot;hidden&quot;</code>.
                Omit{" "}
                <code className="font-mono">mode</code> only if visible is the
                default you want.
              </p>
              <p>
                Hidden Activity preserves state, but it does not guarantee that
                hidden work keeps running.
              </p>
              <p>
                If you actually want a full reset on reopen, do not use
                Activity. Unmount the subtree instead.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold tracking-tight">
              How to use it well
            </h2>
            <p className="max-w-3xl text-muted-foreground">
              These demos focus on the patterns the React docs make Activity a
              good fit for: preserving state across temporary hiding, and
              preparing likely-next UI ahead of time when that work happens
              during render.
            </p>
          </div>

          <div className="grid gap-6">
            <SandpackCard
              title="Tabbed UI with preserved draft state"
              description="This is the canonical Activity use case. The Compose tab keeps the textarea DOM and user input when it becomes hidden."
              code={tabsExample}
              tone="good"
              height={420}
            />
            <SandpackCard
              title="Warm the next step with Suspense"
              description="Activity keeps the next screen mounted, but Suspense is what actually starts render-time async work early. Do not rely on hidden Effects for this."
              code={preloadExample}
              tone="good"
              height={440}
            />
            <SandpackCard
              title="Keep media mounted so preload can work"
              description="This is the example previously shown on the dedicated video-preload page. Activity keeps the video element in the DOM while hidden, which lets the browser honor preload and makes trailer playback feel immediate when the user reveals it."
              code={videoPreloadExample}
              tone="good"
              height={500}
            />
          </div>
        </section>

        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold tracking-tight">
              How not to use it
            </h2>
            <p className="max-w-3xl text-muted-foreground">
              Activity is not a blanket replacement for conditional rendering.
              These cases are where teams usually over-apply it.
            </p>
          </div>

          <div className="grid gap-6">
            <SandpackCard
              title="Wrong when the UI should reset on reopen"
              description="A composer, wizard, or modal sometimes needs a fresh start every time. Activity preserves state, so it will keep stale inputs unless you reset them manually."
              code={wrongResetExample}
              tone="bad"
              height={430}
            />
            <SandpackCard
              title="Wrong when hidden effects must keep running"
              description="Hidden Activities clean up Effects. If a hidden panel still needs polling, presence, media playback, or subscriptions, Activity is the wrong abstraction."
              code={wrongEffectsExample}
              tone="bad"
              height={400}
            />
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <Card className="border-emerald-200 bg-emerald-50/60 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Best practices</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-emerald-950/80">
              <p>
                Use Activity at UI boundaries the user can reasonably return to
                soon: tabs, drawers, side panels, expanded detail views, and
                next steps in a flow.
              </p>
              <p>
                Prefer small, intentional boundaries. Wrapping a focused subtree
                is easier to reason about than hiding half the page.
              </p>
              <p>
                Assume hidden Effects are gone. If the subtree needs background
                work, move that work above the Activity boundary.
              </p>
              <p>
                Treat Activity as a UX tool first and a performance tool second.
                Use it where preserving user context is the real win.
              </p>
            </CardContent>
          </Card>

          <Card className="border-rose-200 bg-rose-50/60 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Caveats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-rose-950/80">
              <p>
                Hidden Activity uses DOM hiding, so components that render only
                raw text do not produce a hidden DOM node you can preserve.
              </p>
              <p>
                Preserving hidden subtrees still has a memory cost. If the user
                is unlikely to come back soon, unmounting is often cleaner.
              </p>
              <p>
                If your hidden subtree becomes visible inside a View Transition,
                React can coordinate that visibility change with the transition
                animation.
              </p>
              <p>
                Activity does not replace data caching, routing, or suspense. It
                solves UI visibility and state restoration.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4 rounded-[28px] border border-border/70 bg-background/80 p-6 shadow-sm">
          <h2 className="text-2xl font-semibold tracking-tight">
            Practical decision rule
          </h2>
          <p className="max-w-4xl text-sm leading-7 text-muted-foreground">
            If hiding the subtree should preserve what the user already did, use{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              &lt;Activity&gt;
            </code>
            . If hiding it should stop it and forget it, unmount it.
          </p>
          <p className="max-w-4xl text-sm leading-7 text-muted-foreground">
            This page is based on the local research under{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              docs/activity-component
            </code>{" "}
            and the official React Activity reference and React 19.2 release
            notes.
          </p>
        </section>
      </div>
    </main>
  );
}
