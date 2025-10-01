"use client";
import * as React from "react";

type Toast = { id: number; type?: "success" | "error"; message: string };

export default function Toaster() {
  const [items, setItems] = React.useState<Toast[]>([]);
  React.useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as { type?: Toast["type"]; message: string };
      setItems((prev) => [...prev, { id: Date.now() + Math.random(), ...detail }]);
      // auto-dismiss
      setTimeout(() => {
        setItems((prev) => prev.slice(1));
      }, 2500);
    };
    window.addEventListener("app:toast", handler as any);
    return () => window.removeEventListener("app:toast", handler as any);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2">
      {items.map((t) => (
        <div
          key={t.id}
          className="rounded-md border px-3 py-2 shadow"
          style={{
            background: t.type === "error" ? "rgba(239,68,68,.1)" : "rgba(34,197,94,.1)",
            borderColor: t.type === "error" ? "rgba(239,68,68,.35)" : "rgba(34,197,94,.35)",
          }}
        >
          <span className="text-sm">
            {t.message}
          </span>
        </div>
      ))}
    </div>
  );
}

// helper
export function toast(opts: { message: string; type?: "success" | "error" }) {
  window.dispatchEvent(new CustomEvent("app:toast", { detail: opts }));
}
