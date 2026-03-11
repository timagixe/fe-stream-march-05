"use client";

import Link from "next/link";
import { Sandpack } from "@codesandbox/sandpack-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const basicActionExample = `import { useState } from "react";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        padding: "10px 14px",
        borderRadius: 12,
        border: "none",
        background: pending ? "#94a3b8" : "#0f172a",
        color: "white",
        fontWeight: 600,
      }}
    >
      {pending ? "Saving..." : "Create note"}
    </button>
  );
}

export default function App() {
  const [notes, setNotes] = useState(["Read the React 19 post"]);

  async function createNote(formData) {
    await new Promise((resolve) => setTimeout(resolve, 900));
    const title = formData.get("title");
    setNotes((current) => [title, ...current]);
  }

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <form action={createNote} style={{ display: "grid", gap: 12 }}>
        <input
          name="title"
          placeholder="Uncontrolled input resets after success"
          style={{
            padding: "10px 12px",
            borderRadius: 12,
            border: "1px solid #cbd5e1",
          }}
        />
        <SubmitButton />
      </form>

      <div style={{ border: "1px solid #e2e8f0", borderRadius: 16, padding: 16 }}>
        <p style={{ marginTop: 0, fontWeight: 600 }}>Saved notes</p>
        <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8 }}>
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
`;

const formActionExample = `import { useState } from "react";
import { useFormStatus } from "react-dom";

async function saveDraft(formData) {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return {
    mode: "draft",
    title: formData.get("title"),
  };
}

async function publishPost(formData) {
  await new Promise((resolve) => setTimeout(resolve, 1100));
  return {
    mode: "published",
    title: formData.get("title"),
  };
}

function Status() {
  const { pending, action } = useFormStatus();

  let label = "Idle";
  if (pending && action?.name === "draftSubmit") label = "Saving draft...";
  if (pending && action?.name === "defaultSubmit") label = "Publishing...";

  return <p style={{ margin: 0, color: "#475569" }}>{label}</p>;
}

export default function App() {
  const [history, setHistory] = useState([]);

  async function defaultSubmit(formData) {
    const result = await publishPost(formData);
    setHistory((current) => [result, ...current]);
  }

  async function draftSubmit(formData) {
    const result = await saveDraft(formData);
    setHistory((current) => [result, ...current]);
  }

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <form action={defaultSubmit} style={{ display: "grid", gap: 12 }}>
        <input
          name="title"
          placeholder="Post title"
          style={{
            padding: "10px 12px",
            borderRadius: 12,
            border: "1px solid #cbd5e1",
          }}
        />

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            type="submit"
            formAction={draftSubmit}
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              border: "1px solid #cbd5e1",
              background: "white",
            }}
          >
            Save draft
          </button>
          <button
            type="submit"
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              border: "none",
              background: "#0f172a",
              color: "white",
            }}
          >
            Publish
          </button>
        </div>

        <Status />
      </form>

      <div style={{ border: "1px solid #e2e8f0", borderRadius: 16, padding: 16 }}>
        <p style={{ marginTop: 0, fontWeight: 600 }}>Submission history</p>
        <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8 }}>
          {history.map((entry, index) => (
            <li key={index}>
              {entry.mode}: {entry.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
`;

const formStatusDataExample = `import { useFormStatus } from "react-dom";

function Inspector() {
  const { pending, data, method } = useFormStatus();
  const email = data?.get("email");
  const role = data?.get("role");

  return (
    <div
      style={{
        border: "1px solid #e2e8f0",
        borderRadius: 16,
        padding: 16,
        background: "#f8fafc",
      }}
    >
      <p style={{ marginTop: 0, fontWeight: 600 }}>useFormStatus snapshot</p>
      <p style={{ margin: "6px 0" }}>pending: {String(pending)}</p>
      <p style={{ margin: "6px 0" }}>method: {method || "(none yet)"}</p>
      <p style={{ margin: "6px 0" }}>email: {email || "(waiting for submit)"}</p>
      <p style={{ margin: "6px 0" }}>role: {role || "(waiting for submit)"}</p>
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        padding: "10px 14px",
        borderRadius: 12,
        border: "none",
        background: pending ? "#16a34a" : "#166534",
        color: "white",
        fontWeight: 600,
      }}
    >
      {pending ? "Requesting..." : "Request access"}
    </button>
  );
}

export default function App() {
  async function requestAccess() {
    await new Promise((resolve) => setTimeout(resolve, 1200));
  }

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <form action={requestAccess} style={{ display: "grid", gap: 12 }}>
        <input
          name="email"
          type="email"
          placeholder="name@company.com"
          defaultValue="team@react.dev"
          style={{
            padding: "10px 12px",
            borderRadius: 12,
            border: "1px solid #cbd5e1",
          }}
        />

        <select
          name="role"
          defaultValue="speaker"
          style={{
            padding: "10px 12px",
            borderRadius: 12,
            border: "1px solid #cbd5e1",
          }}
        >
          <option value="speaker">Speaker</option>
          <option value="reviewer">Reviewer</option>
          <option value="guest">Guest</option>
        </select>

        <SubmitButton />
        <Inspector />
      </form>
    </div>
  );
}
`;

const requestResetExample = `import { startTransition, useRef, useState } from "react";
import { requestFormReset } from "react-dom";

export default function App() {
  const formRef = useRef(null);
  const [preview, setPreview] = useState("");
  const [saved, setSaved] = useState([]);

  async function saveDraft(formData) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const message = formData.get("message");
    setSaved((current) => [message, ...current]);
    setPreview("");
  }

  function clearDraft() {
    startTransition(() => {
      requestFormReset(formRef.current);
      setPreview("");
    });
  }

  return (
    <div style={{ fontFamily: "system-ui", padding: 20, display: "grid", gap: 16 }}>
      <form ref={formRef} action={saveDraft} style={{ display: "grid", gap: 12 }}>
        <textarea
          name="message"
          placeholder="Write an announcement"
          onChange={(event) => setPreview(event.target.value)}
          style={{
            minHeight: 120,
            padding: 12,
            borderRadius: 14,
            border: "1px solid #cbd5e1",
          }}
        />

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            type="submit"
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              border: "none",
              background: "#0f766e",
              color: "white",
            }}
          >
            Save announcement
          </button>
          <button
            type="button"
            onClick={clearDraft}
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              border: "1px solid #cbd5e1",
              background: "white",
            }}
          >
            Clear with requestFormReset
          </button>
        </div>
      </form>

      <div style={{ border: "1px solid #e2e8f0", borderRadius: 16, padding: 16 }}>
        <p style={{ marginTop: 0, fontWeight: 600 }}>Live preview</p>
        <p style={{ marginBottom: 0 }}>{preview || "(empty)"}</p>
      </div>

      <div style={{ border: "1px solid #e2e8f0", borderRadius: 16, padding: 16 }}>
        <p style={{ marginTop: 0, fontWeight: 600 }}>Saved announcements</p>
        <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8 }}>
          {saved.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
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
        : "border-sky-200 bg-sky-50/70";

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
              showConsole: true,
            }}
            theme="light"
          />
        </div>
      </CardContent>
    </Card>
  );
}

function SourceLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-sm font-medium text-sky-700 underline decoration-sky-300 underline-offset-4 hover:text-sky-900"
    >
      {children}
    </a>
  );
}

export default function FormActionsPage() {
  return (
    <main className="min-h-[calc(100vh-97px)] bg-[linear-gradient(180deg,rgba(239,246,255,0.92),rgba(255,255,255,1)_26%,rgba(248,250,252,1)_100%)] px-6 py-10">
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
              className="rounded-full border border-sky-200 bg-sky-100 px-3 py-1 text-sky-900"
            >
              React 19.0.0
            </Badge>
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              React DOM Form Actions
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
              React 19 lets forms submit functions directly with{" "}
              <code className="rounded bg-background px-1.5 py-0.5 font-mono text-sm">
                &lt;form action&gt;
              </code>{" "}
              and per-button{" "}
              <code className="rounded bg-background px-1.5 py-0.5 font-mono text-sm">
                formAction
              </code>
              , exposes submission state through{" "}
              <code className="rounded bg-background px-1.5 py-0.5 font-mono text-sm">
                useFormStatus
              </code>
              , and adds{" "}
              <code className="rounded bg-background px-1.5 py-0.5 font-mono text-sm">
                requestFormReset
              </code>{" "}
              for explicit resets.
            </p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <PrincipleCard
            title="Functions are valid form actions"
            body="Passing a function to form action or button formAction turns submission into a React Action instead of a URL navigation."
          />
          <PrincipleCard
            title="useFormStatus is scoped"
            body="It only reports the nearest parent form, so status readers belong in child components rendered inside the form."
          />
          <PrincipleCard
            title="Successful actions reset uncontrolled fields"
            body="The docs emphasize automatic reset for uncontrolled inputs after a successful form Action."
          />
          <PrincipleCard
            title="formAction overrides the form"
            body="Buttons and submit inputs can swap the submission function for one click without duplicating the surrounding form."
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">API reference</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
              <div className="rounded-2xl border border-sky-200 bg-sky-50 p-4 font-mono text-sm text-sky-950">
                {"<form action={async (formData) => { ... }} />"}
                <br />
                {"<button formAction={async (formData) => { ... }} />"}
                <br />
                {"const { pending, data, method, action } = useFormStatus()"}
                <br />
                {"requestFormReset(formElement)"}
              </div>
              <p>
                Based on the reviewed docs in{" "}
                <code className="font-mono">docs/form-actions</code>, the key
                mental model is that React DOM now treats form submission as a
                first-class Action flow instead of forcing everything through{" "}
                <code className="font-mono">onSubmit</code>.
              </p>
              <p>
                One detail from the{" "}
                <code className="font-mono">&lt;form&gt;</code> reference
                matters in practice: once you pass a function to{" "}
                <code className="font-mono">action</code> or{" "}
                <code className="font-mono">formAction</code>, the submission
                method is effectively POST, regardless of the form&apos;s{" "}
                <code className="font-mono">method</code> prop.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">What to highlight</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="font-medium text-foreground">December 5, 2024</p>
                <p className="mt-2">
                  React 19.0.0 shipped stable with built-in form Actions in
                  React DOM, plus{" "}
                  <code className="font-mono">useFormStatus</code> and{" "}
                  <code className="font-mono">requestFormReset</code>.
                </p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <p className="font-medium text-foreground">
                  Main docs takeaway
                </p>
                <p className="mt-2">
                  Use form Actions for submission logic, use{" "}
                  <code className="font-mono">useFormStatus</code> from nested
                  design-system components, and keep{" "}
                  <code className="font-mono">requestFormReset</code> for
                  explicit reset flows rather than basic success cases.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-sky-600">
            <span className="text-3xl">+</span> Best practices
          </h2>
          <div className="space-y-4 text-slate-700">
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Prefer action props over boilerplate submit handlers
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                If the job is “take FormData and submit it,” the form Action API
                is the cleaner shape than wiring manual preventDefault logic.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Put pending UI in reusable children
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                A submit button, footer, or inspector component inside the form
                can read status without prop drilling.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Use formAction for multi-intent forms
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Save draft, publish, approve, reject, and similar flows fit well
                when the fields stay the same but the submit intent varies.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="font-medium text-slate-900">
                Treat requestFormReset as the explicit escape hatch
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Reach for it when you want a deliberate reset button or a custom
                helper path, not as the default for every successful action.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-sky-600">
            <span className="text-3xl">!</span> Caveats from the docs
          </h2>
          <ul className="space-y-4 text-slate-700">
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">-</span>
              <span>
                <strong className="text-slate-900">
                  useFormStatus only sees a parent form.
                </strong>{" "}
                Calling it in the same component that renders the form will not
                track that form.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">-</span>
              <span>
                <strong className="text-slate-900">
                  Function actions are not generic GET handlers.
                </strong>{" "}
                The React docs state they submit as POST even if the form method
                prop says otherwise.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">-</span>
              <span>
                <strong className="text-slate-900">
                  Automatic reset mostly helps uncontrolled inputs.
                </strong>{" "}
                If you mirror the form in React state, that state still needs
                its own update logic.
              </span>
            </li>
            <li className="flex gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
              <span className="text-rose-500">-</span>
              <span>
                <strong className="text-slate-900">
                  requestFormReset is a side effect.
                </strong>{" "}
                Keep it in the actual action or wrap the manual reset path in{" "}
                <code className="font-mono">startTransition</code>.
              </span>
            </li>
          </ul>
        </section>

        <section className="mb-2">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-sky-600">
            <span className="text-3xl">*</span> Interactive examples
          </h2>

          <div className="mb-8">
            <SandpackCard
              title="1. Basic form Action plus pending submit button"
              description="A function is passed directly to form action. The nested submit button uses useFormStatus to disable itself while the Action runs, and the uncontrolled input resets after success."
              code={basicActionExample}
              tone="good"
              height={360}
            />
          </div>

          <div className="mb-8">
            <SandpackCard
              title="2. formAction lets one button override the form"
              description="The form defaults to publish, but the draft button swaps in a different Action. The status component reads which function is currently pending."
              code={formActionExample}
              tone="default"
              height={390}
            />
          </div>

          <div className="mb-8">
            <SandpackCard
              title="3. useFormStatus can inspect submitted FormData"
              description="This mirrors the official docs: pending UI can also read the actual data and method from the in-flight submission, not just a boolean flag."
              code={formStatusDataExample}
              tone="default"
              height={420}
            />
          </div>

          <SandpackCard
            title="4. requestFormReset for an explicit clear action"
            description="React already resets uncontrolled fields after a successful form Action. This example shows the separate manual API for an explicit clear button, wrapped in startTransition so the reset runs in a valid transition-backed path."
            code={requestResetExample}
            tone="good"
            height={430}
          />
        </section>

        <section className="space-y-6">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-sky-600">
            <span className="text-3xl">=</span> Sources
          </h2>
          <Card className="border-border/70 shadow-sm">
            <CardContent className="space-y-4 pt-6 text-sm leading-7 text-muted-foreground">
              <p>
                This page was built from the local research folder{" "}
                <code className="font-mono">docs/form-actions</code> and the
                official React 19 release material.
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
