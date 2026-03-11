"use client";

import Link from "next/link";
import { Sandpack } from "@codesandbox/sandpack-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const basicRefPropExample = `import { useRef } from "react";

function SearchInput({ label, ref }) {
  return (
    <label style={{ display: "grid", gap: 8 }}>
      <span style={{ fontWeight: 600 }}>{label}</span>
      <input
        ref={ref}
        placeholder="Search React 19 notes"
        style={{
          padding: "10px 12px",
          borderRadius: 12,
          border: "1px solid #cbd5e1",
        }}
      />
    </label>
  );
}

export default function App() {
  const inputRef = useRef(null);

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <p style={{ margin: 0, color: "#475569" }}>
        In React 19, a function component can read ref directly from props.
      </p>

      <SearchInput label="Topic" ref={inputRef} />

      <button
        type="button"
        onClick={() => inputRef.current?.focus()}
        style={{
          width: "fit-content",
          padding: "10px 14px",
          borderRadius: 12,
          border: "none",
          background: "#0f172a",
          color: "white",
          fontWeight: 600,
        }}
      >
        Focus the input
      </button>
    </div>
  );
}
`;

const passThroughExample = `import { useRef } from "react";

function InputFrame({ title, children }) {
  return (
    <div
      style={{
        border: "1px solid #cbd5e1",
        borderRadius: 18,
        padding: 16,
        background: "white",
        display: "grid",
        gap: 12,
      }}
    >
      <p style={{ margin: 0, fontWeight: 600 }}>{title}</p>
      {children}
    </div>
  );
}

function PlainInput(props) {
  return (
    <input
      {...props}
      style={{
        width: "100%",
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid #cbd5e1",
      }}
    />
  );
}

function SearchField({ ref, placeholder }) {
  return (
    <InputFrame title="Ref passed through regular props">
      <PlainInput ref={ref} placeholder={placeholder} />
    </InputFrame>
  );
}

export default function App() {
  const searchRef = useRef(null);

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <SearchField ref={searchRef} placeholder="No forwardRef wrapper needed" />

      <button
        type="button"
        onClick={() => {
          searchRef.current?.focus();
          searchRef.current?.select();
        }}
        style={{
          width: "fit-content",
          padding: "10px 14px",
          borderRadius: 12,
          border: "1px solid #cbd5e1",
          background: "#eff6ff",
          fontWeight: 600,
        }}
      >
        Focus and select
      </button>
    </div>
  );
}
`;

const imperativeHandleExample = `import { useImperativeHandle, useRef, useState } from "react";

function Composer({ ref }) {
  const textareaRef = useRef(null);

  useImperativeHandle(
    ref,
    () => ({
      focus() {
        textareaRef.current?.focus();
      },
      insertTemplate(template) {
        const node = textareaRef.current;
        if (!node) return;

        const nextValue = [node.value, template].filter(Boolean).join("\\n\\n");
        node.value = nextValue;
        node.dispatchEvent(new Event("input", { bubbles: true }));
        node.focus();
      },
    }),
    [],
  );

  return (
    <textarea
      ref={textareaRef}
      placeholder="Write release notes"
      style={{
        minHeight: 150,
        padding: 12,
        borderRadius: 14,
        border: "1px solid #cbd5e1",
      }}
    />
  );
}

export default function App() {
  const composerRef = useRef(null);
  const [log, setLog] = useState("Waiting for imperative calls");

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <Composer ref={composerRef} />

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={() => {
            composerRef.current?.focus();
            setLog("focus()");
          }}
          style={{
            padding: "10px 14px",
            borderRadius: 12,
            border: "none",
            background: "#0f766e",
            color: "white",
            fontWeight: 600,
          }}
        >
          Focus via handle
        </button>

        <button
          type="button"
          onClick={() => {
            composerRef.current?.insertTemplate("- React 19\\n- ref as a prop\\n- useImperativeHandle");
            setLog("insertTemplate(...)");
          }}
          style={{
            padding: "10px 14px",
            borderRadius: 12,
            border: "1px solid #99f6e4",
            background: "#f0fdfa",
            fontWeight: 600,
          }}
        >
          Insert template
        </button>
      </div>

      <p style={{ margin: 0, color: "#475569" }}>Last call: {log}</p>
    </div>
  );
}
`;

const elementPropsRefExample = `import { useMemo, useRef } from "react";

function Field({ ref, placeholder }) {
  return (
    <input
      ref={ref}
      placeholder={placeholder}
      style={{
        width: "100%",
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid #cbd5e1",
      }}
    />
  );
}

export default function App() {
  const fieldRef = useRef(null);

  const element = useMemo(() => {
    return <Field ref={fieldRef} placeholder="Read my ref from element.props.ref" />;
  }, []);

  const sameRefObject = element.props.ref === fieldRef;

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <p style={{ margin: 0, color: "#475569" }}>
        React 19 deprecates element.ref access. If a library inspects a React element,
        it should use element.props.ref instead.
      </p>

      <div
        style={{
          border: "1px solid #cbd5e1",
          borderRadius: 16,
          padding: 16,
          background: "#f8fafc",
          display: "grid",
          gap: 10,
        }}
      >
        <p style={{ margin: 0 }}>element.props.ref === fieldRef: {String(sameRefObject)}</p>
        <button
          type="button"
          onClick={() => element.props.ref.current?.focus()}
          style={{
            width: "fit-content",
            padding: "10px 14px",
            borderRadius: 12,
            border: "1px solid #cbd5e1",
            background: "white",
            fontWeight: 600,
          }}
        >
          Focus via element.props.ref
        </button>
      </div>

      {element}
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
};

function SandpackCard({
  title,
  description,
  code,
  tone = "default",
  height = 360,
}: SandpackCardProps) {
  const toneClassName =
    tone === "good"
      ? "border-emerald-200 bg-emerald-50/70"
      : tone === "bad"
        ? "border-rose-200 bg-rose-50/70"
        : "border-indigo-200 bg-indigo-50/70";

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

function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-sm font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
    >
      {children}
    </a>
  );
}

export default function RefAsPropPage() {
  return (
    <main className="min-h-[calc(100vh-97px)] bg-[linear-gradient(180deg,rgba(238,242,255,0.9),rgba(255,255,255,1)_26%,rgba(248,250,252,1)_100%)] px-6 py-10">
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
              className="rounded-full border border-indigo-200 bg-indigo-100 px-3 py-1 text-indigo-900"
            >
              React 19.0.0
            </Badge>
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Ref As Prop
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
              React 19 lets function components receive{" "}
              <code className="rounded bg-background px-1.5 py-0.5 font-mono text-sm">
                ref
              </code>{" "}
              like any other prop, which removes much of the need for{" "}
              <code className="rounded bg-background px-1.5 py-0.5 font-mono text-sm">
                forwardRef
              </code>
              . React 19 also deprecates{" "}
              <code className="rounded bg-background px-1.5 py-0.5 font-mono text-sm">
                element.ref
              </code>{" "}
              in favor of{" "}
              <code className="rounded bg-background px-1.5 py-0.5 font-mono text-sm">
                element.props.ref
              </code>
              .
            </p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <PrincipleCard
            title="Function components can read ref directly"
            body="For new function components in React 19, ref no longer requires a forwardRef wrapper just to pass it through."
          />
          <PrincipleCard
            title="forwardRef still works, but it is no longer the default"
            body="The React 19 docs frame ref-as-prop as the new normal and say future versions will deprecate forwardRef."
          />
          <PrincipleCard
            title="Imperative handles still matter"
            body="useImperativeHandle now becomes simpler because the component can receive ref straight from props."
          />
          <PrincipleCard
            title="Inspect refs on element.props"
            body="If library code reads refs from React elements, it should move from element.ref to element.props.ref."
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">API reference</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-4 font-mono text-sm text-indigo-950">
                {"function MyInput({ ref, ...props }) {"}
                <br />
                {"  return <input ref={ref} {...props} />;"}
                <br />
                {"}"}
                <br />
                <br />
                {"useImperativeHandle(ref, () => handle, deps)"}
                <br />
                {"element.props.ref"}
              </div>
              <p>
                The local docs in <code className="font-mono">docs/ref-as-prop</code>{" "}
                and the official React 19 release notes align on the core
                message: new function components can treat{" "}
                <code className="font-mono">ref</code> as part of the normal
                props contract.
              </p>
              <p>
                The GitHub release also explicitly marks{" "}
                <code className="font-mono">element.ref</code> as deprecated and
                points library authors toward{" "}
                <code className="font-mono">element.props.ref</code>.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">What changed in React 19</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="font-medium text-foreground">December 5, 2024</p>
                <p className="mt-2">
                  React 19 shipped stable and documented ref-as-prop for
                  function components in the official blog post.
                </p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <p className="font-medium text-foreground">Migration effect</p>
                <p className="mt-2">
                  Many simple <code className="font-mono">forwardRef</code>{" "}
                  wrappers become plain function components, while imperative
                  APIs move to <code className="font-mono">useImperativeHandle</code>{" "}
                  with less ceremony.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-indigo-600">
            <span className="text-3xl">+</span> Best practices
          </h2>
          <div className="space-y-4 text-slate-700">
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Use plain ref pass-through for DOM exposure
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                If the parent only needs the underlying input, textarea, video,
                or scroll container, pass the ref through directly.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Use useImperativeHandle when you want a smaller API surface
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Expose the exact methods a parent should call instead of leaking
                the full DOM node.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Prefer declarative props when they can express the behavior
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Refs are for focusing, scrolling, selection, and similar
                imperative escape hatches, not for routine data flow.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Update library internals that inspect element refs
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                If you clone or analyze React elements, move all read access to{" "}
                <code className="font-mono">element.props.ref</code>.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-indigo-600">
            <span className="text-3xl">!</span> Caveats from the docs
          </h2>
          <ul className="space-y-4 text-slate-700">
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">-</span>
              <span>
                <strong className="text-slate-900">
                  This is for function components.
                </strong>{" "}
                Refs passed to class components still point at the instance and
                are not exposed as props.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">-</span>
              <span>
                <strong className="text-slate-900">
                  forwardRef is not gone yet.
                </strong>{" "}
                Existing code continues to work in React 19, but new code can
                usually avoid it.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">-</span>
              <span>
                <strong className="text-slate-900">
                  element.ref is a deprecation path.
                </strong>{" "}
                Access may warn in React 19, so examples and library code should
                use <code className="font-mono">element.props.ref</code>.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">-</span>
              <span>
                <strong className="text-slate-900">
                  The new JSX transform is required.
                </strong>{" "}
                The React 19 release notes call this out because ref-as-prop is
                part of the reason the newer transform is now mandatory.
              </span>
            </li>
          </ul>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-indigo-600">
            <span className="text-3xl">*</span> Interactive examples
          </h2>

          <div className="mb-8">
            <SandpackCard
              title="1. Basic ref-as-prop on a function component"
              description="This is the direct React 19 migration target: a plain function component receives ref in props and forwards it to a DOM node."
              code={basicRefPropExample}
              tone="good"
              height={360}
            />
          </div>

          <div className="mb-8">
            <SandpackCard
              title="2. Pass a ref through multiple layers without forwardRef"
              description="Ref can move through wrapper components as a normal prop, which removes a lot of old wrapper boilerplate."
              code={passThroughExample}
              tone="default"
              height={370}
            />
          </div>

          <div className="mb-8">
            <SandpackCard
              title="3. useImperativeHandle with the new ref prop"
              description="The component receives ref directly, keeps the DOM node private, and exposes a focused imperative API instead."
              code={imperativeHandleExample}
              tone="good"
              height={430}
            />
          </div>

          <SandpackCard
            title="4. element.props.ref replaces deprecated element.ref"
            description="This is a library-author concern more than an app concern. If you inspect a React element object, read the ref from props rather than from the deprecated element.ref field."
            code={elementPropsRefExample}
            tone="default"
            height={410}
          />
        </section>

        <section className="space-y-6">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-indigo-600">
            <span className="text-3xl">=</span> Sources
          </h2>
          <Card className="border-border/70 shadow-sm">
            <CardContent className="space-y-4 pt-6 text-sm leading-7 text-muted-foreground">
              <p>
                This page uses the local research in{" "}
                <code className="font-mono">docs/ref-as-prop</code> together
                with the official React 19 release material.
              </p>
              <div className="flex flex-col gap-2">
                <SourceLink href="https://react.dev/blog/2024/12/05/react-19">
                  react.dev: React 19 blog post
                </SourceLink>
                <SourceLink href="https://github.com/facebook/react/releases/tag/v19.0.0">
                  GitHub: React 19.0.0 release notes
                </SourceLink>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
