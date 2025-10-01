"use client";

import { useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Option = { id: string; label: string };

export default function UserSelect({
  options,
  value,
  onChange,
  placeholder = "Digite um nome",
  className,
}: {
  options: Option[];
  value?: string; // id selecionado
  onChange?: (id: string | undefined) => void;
  placeholder?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const selected = useMemo(
    () => options.find((o) => o.id === value),
    [options, value]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

  return (
    <div className={cn("relative", className)}>
      {/* "Botão" fechado */}
      <button
        ref={btnRef}
        type="button"
        className={cn(
          "flex w-[260px] items-center justify-between",
          "rounded-full border border-white/20 bg-neutral-900 px-4 py-2",
          "text-sm text-white shadow-sm",
          "focus:outline-none focus:ring-2 focus:ring-white/20"
        )}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        title="Selecionar usuário"
      >
        <span className={cn(!selected && "text-white/50")}>
          {selected ? selected.label : "Matheus Silveira"}{/* default do Figma */}
        </span>
        <ChevronDown className="ml-2 h-4 w-4 opacity-80" />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          role="listbox"
          className={cn(
            "absolute z-50 mt-2 w-[320px] overflow-hidden",
            "rounded-2xl border border-white/15 bg-neutral-900 shadow-lg"
          )}
        >
          <div className="px-3 pb-2 pt-3">
            <input
              autoFocus
              placeholder={placeholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={cn(
                "w-full rounded-full border border-white/20 bg-neutral-900 px-4 py-2",
                "text-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/20"
              )}
            />
          </div>

          <div className="max-h-60 overflow-auto py-1">
            {filtered.length === 0 ? (
              <div className="px-4 py-3 text-sm text-white/60">
                Nenhum resultado
              </div>
            ) : (
              filtered.map((o) => {
                const active = o.id === value;
                return (
                  <button
                    key={o.id}
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onChange?.(o.id);
                      setOpen(false);
                      setQuery("");
                      btnRef.current?.focus();
                    }}
                    className={cn(
                      "block w-full cursor-pointer px-4 py-2 text-left text-sm text-white",
                      active ? "bg-white/10" : "hover:bg-white/5"
                    )}
                  >
                    {o.label}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
