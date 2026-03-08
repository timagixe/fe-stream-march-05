"use client";

import React, { useState, useEffect, useRef, Activity } from "react";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Movie = {
  id: string;
  title: string;
  videoUrl: string;
};

const SAMPLE_MOVIE: Movie = {
  id: "1",
  title: "Big Buck Bunny",
  videoUrl:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
};

function useAutoplay(
  showTrailer: boolean,
  videoRef: React.RefObject<HTMLVideoElement | null>,
) {
  useEffect(() => {
    const video = videoRef.current;
    if (!(video instanceof HTMLVideoElement)) return;
    if (!showTrailer) {
      void video.pause();
      return;
    }

    video.volume = 1;
    void video.play();
    return () => {
      void video.pause();
    };
  }, [showTrailer, videoRef]);
}

function MovieTrailer({ movie }: { movie: Movie }) {
  const [showTrailer, setShowTrailer] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  useAutoplay(showTrailer, videoRef);

  return (
    <div className="mb-6">
      <Button
        onClick={() => setShowTrailer(!showTrailer)}
        className="mb-4"
        variant="default"
      >
        {showTrailer ? "Hide Trailer" : "Watch Trailer"}
      </Button>
      <Activity mode={showTrailer ? "visible" : "hidden"}>
        <div className="overflow-hidden rounded-lg">
          <video
            ref={videoRef}
            src={movie.videoUrl}
            title={movie.title}
            loop
            controls
            preload="auto"
            className="w-full max-w-2xl rounded-lg border border-border bg-muted"
          />
        </div>
      </Activity>
    </div>
  );
}

export default function ActivityVideoPreloadPage() {
  return (
    <main className="min-h-screen p-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-6 inline-block text-sm text-muted-foreground underline-offset-4 hover:underline"
        >
          ← Back
        </Link>

        <h1 className="mb-2 text-3xl font-bold tracking-tight">
          Activity + Video Preloading
        </h1>
        <p className="mb-8 text-muted-foreground">
          Using React 19&apos;s{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
            &lt;Activity&gt;
          </code>{" "}
          to preload video while it&apos;s hidden. Based on{" "}
          <a
            href="https://kentcdodds.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline-offset-4 hover:underline"
          >
            Kent C. Dodds
          </a>{" "}
          example.
        </p>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>The idea</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono">
                preload=&quot;auto&quot;
              </code>{" "}
              on a video only works when the element is in the DOM. If you
              conditionally render the video (e.g. only when the user clicks
              &quot;Watch Trailer&quot;), the browser can&apos;t preload it, so
              playback is delayed.
            </p>
            <p>
              <strong>&lt;Activity&gt;</strong> keeps the video in the DOM but
              in{" "}
              <code className="rounded bg-muted px-1.5 font-mono">hidden</code>{" "}
              mode: it&apos;s visually hidden and effects are cleaned up, but
              the element still exists so{" "}
              <code className="rounded bg-muted px-1.5 font-mono">
                preload=&quot;auto&quot;
              </code>{" "}
              works. When you toggle to &quot;Watch Trailer&quot;, the video can
              start immediately.
            </p>
          </CardContent>
        </Card>

        <h2 className="mb-4 text-xl font-semibold">Demo</h2>
        <MovieTrailer movie={SAMPLE_MOVIE} />
      </div>
    </main>
  );
}
