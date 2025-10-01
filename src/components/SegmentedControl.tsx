"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

type Option<T extends string> = { label: string; value: T };

export default function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  className,
  ariaLabel = "Trocar modo de visualização",
}: {
  options: Option<T>[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
  ariaLabel?: string;
}) {
  const idx = options.findIndex((o) => o.value === value);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const next = (idx + dir + options.length) % options.length;
    onChange(options[next].value);
  };

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn("segmented", className)}
      onKeyDown={onKeyDown}
      tabIndex={0}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            className={cn(
              "segmented-btn focus-ring",
              active
                ? "segmented-btn--active"
                : "text-muted-foreground hover:text-foreground"
            )}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
