"use client";

import { useEffect } from "react";

export default function ErrorPage({ error }: { error: Error }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-background text-foreground px-6 text-center">
      <p className="font-funnel text-3xl font-bold">
        Something went wrong.
      </p>
      <p className="text-muted-foreground max-w-sm">
        This section hit an unexpected error. Reloading usually fixes it.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="px-8 py-3 bg-foreground text-background rounded-full hover:opacity-85 transition cursor-pointer btn-glow"
      >
        Reload page
      </button>
    </div>
  );
}
