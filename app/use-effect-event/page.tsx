"use client";

import Link from "next/link";
import { Sandpack } from "@codesandbox/sandpack-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const timerExampleFull = `import { useState, useEffect, useEffectEvent } from 'react';

export default function Timer() {
  const [count, setCount] = useState(0);
  const [increment, setIncrement] = useState(1);

  const onTick = useEffectEvent(() => {
    setCount(c => c + increment);
  });

  useEffect(() => {
    const id = setInterval(() => onTick(), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: 'system-ui' }}>
      <h1>Counter: {count} <button onClick={() => setCount(0)}>Reset</button></h1>
      <hr />
      <p>Every second, increment by:</p>
      <button disabled={increment === 0} onClick={() => setIncrement(i => i - 1)}>−</button>
      <b style={{ margin: '0 12px' }}>{increment}</b>
      <button onClick={() => setIncrement(i => i + 1)}>+</button>
    </div>
  );
}
`;

const cursorExample = `import { useState, useEffect, useEffectEvent } from 'react';

export default function App() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [canMove, setCanMove] = useState(true);

  const onMove = useEffectEvent(e => {
    if (canMove) setPosition({ x: e.clientX, y: e.clientY });
  });

  useEffect(() => {
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div>
      <label>
        <input type="checkbox" checked={canMove} onChange={e => setCanMove(e.target.checked)} />
        The dot is allowed to move
      </label>
      <div style={{
        position: 'fixed',
        width: 20,
        height: 20,
        backgroundColor: 'hotpink',
        borderRadius: '50%',
        transform: \`translate(\${position.x - 10}px, \${position.y - 10}px)\`,
        pointerEvents: 'none',
      }} />
    </div>
  );
}
`;

const wrongDepsExample = `import { useState, useEffect, useEffectEvent } from 'react';

// 🔴 WRONG: Using useEffectEvent to skip dependencies
export default function WrongExample() {
  const [pageUrl, setPageUrl] = useState('/home');
  
  const logVisit = useEffectEvent(() => {
    console.log('Visited:', pageUrl);
  });

  useEffect(() => {
    logVisit();
  }, []); // Missing pageUrl - logs will be stale!

  return (
    <div style={{ padding: 20, fontFamily: 'system-ui' }}>
      <h2 style={{ marginBottom: 10 }}>Current page: {pageUrl}</h2>
      <p style={{ marginBottom: 15, color: '#666' }}>
        Click buttons and check console — logs stay stale!
      </p>
      <button onClick={() => setPageUrl('/about')} style={{ marginRight: 10, padding: '8px 16px' }}>
        Go to /about
      </button>
      <button onClick={() => setPageUrl('/home')} style={{ padding: '8px 16px' }}>
        Go to /home
      </button>
    </div>
  );
}
`;

const customHookExample = `import { useState, useEffect, useEffectEvent } from 'react';

function useInterval(callback, delay) {
  const onTick = useEffectEvent(callback);
  useEffect(() => {
    if (delay === null) return;
    const id = setInterval(() => onTick(), delay);
    return () => clearInterval(id);
  }, [delay]);
}

function Counter({ incrementBy }) {
  const [count, setCount] = useState(0);
  useInterval(() => setCount(c => c + incrementBy), 1000);
  return <div>Count: {count} (incrementing by {incrementBy})</div>;
}

export default function App() {
  const [incrementBy, setIncrementBy] = useState(1);
  return (
    <div style={{ padding: 20 }}>
      <Counter incrementBy={incrementBy} />
      <p>Change increment: <button onClick={() => setIncrementBy(i => i - 1)}>−</button>
      {incrementBy} <button onClick={() => setIncrementBy(i => i + 1)}>+</button></p>
    </div>
  );
}
`;

function PrincipleCard({ title, body }: { title: string; body: string }) {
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

type SandpackCardProps = {
  title: string;
  description: string;
  code: string;
  tone?: "default" | "good" | "bad";
  height?: number;
  showConsole?: boolean;
};

function SandpackCard({
  title,
  description,
  code,
  tone = "default",
  height = 340,
  showConsole = false,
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
              showConsole,
            }}
            theme="light"
          />
        </div>
      </CardContent>
    </Card>
  );
}

export default function UseEffectEventGuide() {
  return (
    <main className="min-h-[calc(100vh-97px)] bg-[linear-gradient(180deg,rgba(255,251,235,0.85),rgba(255,255,255,1)_28%,rgba(248,250,252,1)_100%)] px-6 py-10">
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
              useEffectEvent
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
              A React Hook that separates events from Effects — use the latest
              values without re-running your Effect.
            </p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <PrincipleCard
            title="Separates events from Effects"
            body="Effect Events let you read the latest props/state without adding them to the Effect's dependency array."
          />
          <PrincipleCard
            title="Always sees latest values"
            body="The callback always accesses the latest committed values from render at the time of the call."
          />
          <PrincipleCard
            title="Call only from Effects"
            body="Effect Events can only be called inside useEffect, useLayoutEffect, useInsertionEffect, or other Effect Events."
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">API Reference</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 font-mono text-sm text-amber-950">
                const onEvent = useEffectEvent(callback)
              </div>
              <p>
                Call at the top level of your component. The returned function
                can accept any arguments and always reads the latest props/state
                when invoked.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Key Points</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>
                Effect Events are non-reactive and must be omitted from your
                Effect&apos;s dependency array.
              </p>
              <p>
                They are useful when some logic needs the latest values but
                should not cause the Effect itself to re-run.
              </p>
              <p>
                Their purpose is to make the reactive part of an Effect explicit
                and keep event-like logic separate.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-amber-500">
            <span className="text-3xl">✓</span> Best Practices
          </h2>
          <div className="space-y-4 text-slate-700">
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Use for logic that should NOT re-trigger the Effect
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                e.g., notifications, logging with latest context, reading UI
                preferences
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Pass reactive values as arguments when they define the event
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Pass url to onVisit(url) so the Effect stays reactive to url
                changes
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Keep Effect Events next to the Effects that use them
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Don&apos;t pass them to child components or custom Hooks
              </p>
            </div>
          </div>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-amber-500">
            <span className="text-3xl">⚠️</span> Caveats
          </h2>
          <ul className="space-y-4 text-slate-700">
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                Call only at the top level — not inside loops or conditions
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                <strong className="text-slate-900">
                  Don&apos;t use to skip dependencies
                </strong>{" "}
                — If a value should cause the Effect to re-run, keep it as a
                dependency. Only use Effect Events for logic that genuinely
                should not re-trigger
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                Effect Event functions do not have a stable identity — they
                intentionally change on every render
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">•</span>
              <span>
                Never call during rendering, and never pass to other components
                or Hooks
              </span>
            </li>
          </ul>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-amber-500">
            <span className="text-3xl">⚡</span> Interactive Examples
          </h2>

          <div className="mb-8">
            <SandpackCard
              title="1. Timer with latest increment"
              description="The counter uses the latest increment value without restarting the interval. Change increment while it runs — it updates immediately."
              code={timerExampleFull}
              tone="good"
              height={320}
            />
          </div>

          <div className="mb-8">
            <SandpackCard
              title="2. Event listener with latest values"
              description='The dot follows the cursor only when "Can move" is checked. The listener is set up once; canMove is read via Effect Event.'
              code={cursorExample}
              tone="good"
              height={320}
            />
          </div>

          <div className="mb-8">
            <SandpackCard
              title="3. useInterval custom Hook"
              description="The callback is wrapped in an Effect Event, so the interval doesn't reset when incrementBy changes."
              code={customHookExample}
              tone="default"
              height={340}
            />
          </div>

          <SandpackCard
            title="4. Wrong: Skipping dependencies"
            description="Using useEffectEvent to avoid listing pageUrl hides a bug — logs stay stale when URL changes."
            code={wrongDepsExample}
            tone="bad"
            height={300}
            showConsole
          />
        </section>

        <section className="space-y-6">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-amber-500">
            <span className="text-3xl">🔧</span> Troubleshooting
          </h2>
          <div className="space-y-4">
            <Card className="border-border/70 shadow-sm">
              <CardContent className="pt-6">
                <p className="font-medium text-foreground">
                  “A function wrapped in useEffectEvent can&apos;t be called
                  during rendering”
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Effect Events can only run inside Effects or other Effect
                  Events. Don&apos;t call them during render.
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/70 shadow-sm">
              <CardContent className="pt-6">
                <p className="font-medium text-foreground">
                  “Functions returned from useEffectEvent must not be included
                  in the dependency array”
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Remove the Effect Event from dependencies. They&apos;re
                  designed to be called without being listed.
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/70 shadow-sm">
              <CardContent className="pt-6">
                <p className="font-medium text-foreground">
                  “Can only be called from Effects”
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Don&apos;t pass Effect Events to event handlers or child
                  components. Use regular functions or useCallback for those
                  cases.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <p className="text-sm text-muted-foreground">
          These examples use <code className="font-mono">useEffectEvent</code>{" "}
          from React 19.2.4.
        </p>
      </div>
    </main>
  );
}
