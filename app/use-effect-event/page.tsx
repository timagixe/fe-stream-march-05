"use client";

import Link from "next/link";
import { Sandpack } from "@codesandbox/sandpack-react";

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

export default function UseEffectEventGuide() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <Link
          href="/"
          className="mb-8 inline-flex items-center text-sm text-slate-400 hover:text-amber-400 transition-colors"
        >
          ← Back to home
        </Link>

        <header className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-white mb-4">
            useEffectEvent
          </h1>
          <p className="text-xl text-slate-400">
            A React Hook that separates events from Effects — use the latest values without re-running your Effect.
          </p>
        </header>

        {/* Key Points */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-amber-400 mb-6 flex items-center gap-2">
            <span className="text-3xl">📌</span> Key Points
          </h2>
          <ul className="space-y-4 text-slate-300">
            <li className="flex gap-3">
              <span className="text-amber-500 font-mono">•</span>
              <span><strong className="text-white">Separates events from Effects</strong> — Effect Events let you read the latest props/state without adding them to the Effect&apos;s dependency array</span>
            </li>
            <li className="flex gap-3">
              <span className="text-amber-500 font-mono">•</span>
              <span><strong className="text-white">Always sees latest values</strong> — The callback always accesses the latest committed values from render at the time of the call</span>
            </li>
            <li className="flex gap-3">
              <span className="text-amber-500 font-mono">•</span>
              <span><strong className="text-white">Excluded from dependencies</strong> — Effect Events are non-reactive and must be omitted from your Effect&apos;s dependency array</span>
            </li>
            <li className="flex gap-3">
              <span className="text-amber-500 font-mono">•</span>
              <span><strong className="text-white">Call only from Effects</strong> — Can only be called inside useEffect, useLayoutEffect, useInsertionEffect, or other Effect Events</span>
            </li>
          </ul>
        </section>

        {/* API Reference */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-amber-400 mb-6 flex items-center gap-2">
            <span className="text-3xl">📖</span> API Reference
          </h2>
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
            <code className="text-amber-300 font-mono text-sm">const onEvent = useEffectEvent(callback)</code>
            <p className="mt-4 text-slate-400 text-sm">
              Call at the top level of your component. The returned function can accept any arguments and always reads the latest props/state when invoked.
            </p>
          </div>
        </section>

        {/* Best Practices */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-emerald-400 mb-6 flex items-center gap-2">
            <span className="text-3xl">✓</span> Best Practices
          </h2>
          <div className="space-y-6">
            <div className="bg-slate-800/30 rounded-lg p-4 border-l-4 border-emerald-500">
              <p className="font-medium text-white">Use for logic that should NOT re-trigger the Effect</p>
              <p className="text-slate-400 text-sm mt-1">e.g., notifications, logging with latest context, reading UI preferences</p>
            </div>
            <div className="bg-slate-800/30 rounded-lg p-4 border-l-4 border-emerald-500">
              <p className="font-medium text-white">Pass reactive values as arguments when they define the &quot;event&quot;</p>
              <p className="text-slate-400 text-sm mt-1">Pass url to onVisit(url) so the Effect stays reactive to url changes</p>
            </div>
            <div className="bg-slate-800/30 rounded-lg p-4 border-l-4 border-emerald-500">
              <p className="font-medium text-white">Keep Effect Events next to the Effects that use them</p>
              <p className="text-slate-400 text-sm mt-1">Don&apos;t pass them to child components or custom Hooks</p>
            </div>
          </div>
        </section>

        {/* Caveats */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-rose-400 mb-6 flex items-center gap-2">
            <span className="text-3xl">⚠️</span> Caveats
          </h2>
          <ul className="space-y-4 text-slate-300">
            <li className="flex gap-3">
              <span className="text-rose-500">•</span>
              <span>Call only at the top level — not inside loops or conditions</span>
            </li>
            <li className="flex gap-3">
              <span className="text-rose-500">•</span>
              <span><strong className="text-white">Don&apos;t use to skip dependencies</strong> — If a value should cause the Effect to re-run, keep it as a dependency. Only use Effect Events for logic that genuinely should not re-trigger</span>
            </li>
            <li className="flex gap-3">
              <span className="text-rose-500">•</span>
              <span>Effect Event functions do not have a stable identity — they intentionally change on every render</span>
            </li>
            <li className="flex gap-3">
              <span className="text-rose-500">•</span>
              <span>Never call during rendering, and never pass to other components or Hooks</span>
            </li>
          </ul>
        </section>

        {/* Interactive Examples */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-amber-400 mb-6 flex items-center gap-2">
            <span className="text-3xl">⚡</span> Interactive Examples
          </h2>

          {/* Example 1: Timer */}
          <div className="mb-12">
            <h3 className="text-lg font-medium text-white mb-2">1. Timer with latest increment</h3>
            <p className="text-slate-400 text-sm mb-4">
              The counter uses the latest <code className="text-amber-300">increment</code> value without restarting the interval. Change increment while it runs — it updates immediately.
            </p>
            <div className="rounded-xl overflow-hidden border border-slate-700">
              <Sandpack
                template="react"
                files={{
                  "/App.js": timerExampleFull,
                }}
                customSetup={{
                  dependencies: { react: "19.2.4", "react-dom": "19.2.4" },
                }}
                options={{
                  showLineNumbers: true,
                  editorHeight: 320,
                }}
                theme="dark"
              />
            </div>
          </div>

          {/* Example 2: Cursor */}
          <div className="mb-12">
            <h3 className="text-lg font-medium text-white mb-2">2. Event listener with latest values</h3>
            <p className="text-slate-400 text-sm mb-4">
              The dot follows the cursor only when &quot;Can move&quot; is checked. The listener is set up once; <code className="text-amber-300">canMove</code> is read via Effect Event.
            </p>
            <div className="rounded-xl overflow-hidden border border-slate-700">
              <Sandpack
                template="react"
                files={{
                  "/App.js": cursorExample,
                }}
                customSetup={{
                  dependencies: { react: "19.2.4", "react-dom": "19.2.4" },
                }}
                options={{
                  showLineNumbers: true,
                  editorHeight: 320,
                }}
                theme="dark"
              />
            </div>
          </div>

          {/* Example 3: Custom Hook */}
          <div className="mb-12">
            <h3 className="text-lg font-medium text-white mb-2">3. useInterval custom Hook</h3>
            <p className="text-slate-400 text-sm mb-4">
              The callback is wrapped in an Effect Event, so the interval doesn&apos;t reset when <code className="text-amber-300">incrementBy</code> changes.
            </p>
            <div className="rounded-xl overflow-hidden border border-slate-700">
              <Sandpack
                template="react"
                files={{
                  "/App.js": customHookExample,
                }}
                customSetup={{
                  dependencies: { react: "19.2.4", "react-dom": "19.2.4" },
                }}
                options={{
                  showLineNumbers: true,
                  editorHeight: 340,
                }}
                theme="dark"
              />
            </div>
          </div>

          {/* Example 4: Wrong usage */}
          <div>
            <h3 className="text-lg font-medium text-rose-400 mb-2">4. ❌ Wrong: Skipping dependencies</h3>
            <p className="text-slate-400 text-sm mb-4">
              Using useEffectEvent to avoid listing <code className="text-amber-300">pageUrl</code> hides a bug — logs stay stale when URL changes.
            </p>
            <div className="rounded-xl overflow-hidden border border-slate-700">
              <Sandpack
                template="react"
                files={{
                  "/App.js": wrongDepsExample,
                }}
                customSetup={{
                  dependencies: { react: "19.2.4", "react-dom": "19.2.4" },
                }}
                options={{
                  showLineNumbers: true,
                  editorHeight: 300,
                  showConsole: true,
                  showNavigator: true,
                }}
                theme="dark"
              />
            </div>
          </div>
        </section>

        {/* Troubleshooting */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-amber-400 mb-6 flex items-center gap-2">
            <span className="text-3xl">🔧</span> Troubleshooting
          </h2>
          <div className="space-y-6">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <p className="font-medium text-white">“A function wrapped in useEffectEvent can&apos;t be called during rendering”</p>
              <p className="text-slate-400 text-sm mt-2">Effect Events can only run inside Effects or other Effect Events. Don&apos;t call them during render.</p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <p className="font-medium text-white">“Functions returned from useEffectEvent must not be included in the dependency array”</p>
              <p className="text-slate-400 text-sm mt-2">Remove the Effect Event from dependencies. They&apos;re designed to be called without being listed.</p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <p className="font-medium text-white">“Can only be called from Effects”</p>
              <p className="text-slate-400 text-sm mt-2">Don&apos;t pass Effect Events to event handlers or child components. Use regular functions or useCallback for those cases.</p>
            </div>
          </div>
        </section>

        <p className="text-slate-500 text-sm">
          These examples use <code className="text-amber-300">useEffectEvent</code> from React 19.2.4.
        </p>
      </div>
    </main>
  );
}
