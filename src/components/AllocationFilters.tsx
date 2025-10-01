"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type AllocationFilterState = {
  q: string;
  tipo: "Todos" | "Financeira" | "Imobilizada";
  status: "Todos" | "Manual" | "$ Financiado" | "Atualização única";
  sort: "titulo-az" | "valor-desc" | "valor-asc" | "atualizacao-recente";
};

export default function AllocationFilters({
  value,
  onChange,
  className,
}: {
  value: AllocationFilterState;
  onChange: (v: AllocationFilterState) => void;
  className?: string;
}) {
  const set = <K extends keyof AllocationFilterState>(k: K, v: AllocationFilterState[K]) =>
    onChange({ ...value, [k]: v });

  const reset = () =>
    onChange({ q: "", tipo: "Todos", status: "Todos", sort: "titulo-az" });

  const hasActive =
    value.q.trim() ||
    value.tipo !== "Todos" ||
    value.status !== "Todos" ||
    value.sort !== "titulo-az";

  return (
    <div className={cn("card p-3", className)}>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col">
          <label className="text-xs text-muted-foreground mb-1">Buscar</label>
          <input
            className="rounded-md border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-foreground/10"
            placeholder="Título, tag…"
            value={value.q}
            onChange={(e) => set("q", e.target.value)}
          />
        </div>

        <div className="flex flex-col">
          <label className="text-xs text-muted-foreground mb-1">Tipo</label>
          <select
            className="rounded-md border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-foreground/10"
            value={value.tipo}
            onChange={(e) => set("tipo", e.target.value as any)}
          >
            <option>Todos</option>
            <option>Financeira</option>
            <option>Imobilizada</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-xs text-muted-foreground mb-1">Status</label>
          <select
            className="rounded-md border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-foreground/10"
            value={value.status}
            onChange={(e) => set("status", e.target.value as any)}
          >
            <option>Todos</option>
            <option>Manual</option>
            <option>$ Financiado</option>
            <option>Atualização única</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-xs text-muted-foreground mb-1">Ordenação</label>
          <select
            className="rounded-md border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-foreground/10"
            value={value.sort}
            onChange={(e) => set("sort", e.target.value as any)}
            title="Ordenar lista"
          >
            <option value="titulo-az">Título (A→Z)</option>
            <option value="valor-desc">Valor (maior → menor)</option>
            <option value="valor-asc">Valor (menor → maior)</option>
            <option value="atualizacao-recente">Atualização (recente)</option>
          </select>
        </div>
      </div>

      <div className="mt-3 flex justify-between text-xs">
        <span className="text-muted-foreground">
          {hasActive ? "Filtros ativos" : "Sem filtros aplicados"}
        </span>
        {hasActive && (
          <button
            className="underline underline-offset-2 hover:opacity-80"
            onClick={reset}
          >
            Limpar filtros
          </button>
        )}
      </div>
    </div>
  );
}
