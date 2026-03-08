import Link from "next/link";

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">Welcome</h1>
      <div className="flex flex-col gap-2">
        <Link
          href="/activity-video-preload"
          className="text-primary underline-offset-4 hover:underline"
        >
          Activity + Video Preloading example
        </Link>
        <Link
          href="/use-effect-event"
          className="text-primary underline-offset-4 hover:underline"
        >
          useEffectEvent Interactive Guide
        </Link>
      </div>
    </main>
  );
}
