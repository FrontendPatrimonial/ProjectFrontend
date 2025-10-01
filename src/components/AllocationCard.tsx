"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Allocation } from "@/types/allocation";
import { brl } from "@/lib/format"; // ✅ nova função importada

export default function AllocationCard({
  item,
  onOpenHistory,
  onUpdateClick,
}: {
  item: Allocation;
  onOpenHistory: (id: string) => void;
  onUpdateClick: (id: string) => void;
}) {
  const statusTone =
    item.status === "Manual"
      ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/30"
      : item.status?.includes("Financiado")
      ? "bg-amber-500/10 text-amber-600 border-amber-500/30"
      : "bg-muted text-foreground/80 border-muted/50";

  const progressPct =
    item.progresso && item.progresso.total > 0
      ? Math.min(
          100,
          Math.round((item.progresso.atual / item.progresso.total) * 100)
        )
      : undefined;

  return (
    <Card className="card h-full flex flex-col">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="text-base truncate">{item.titulo}</CardTitle>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              {/* tipo */}
              <span className="inline-flex items-center rounded-full border border-muted/50 px-2 py-0.5 text-[11px] leading-none text-muted-foreground">
                {item.tipo}
              </span>

              {/* status */}
              {item.status && (
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] leading-none ${statusTone}`}
                >
                  {item.status}
                </span>
              )}

              {/* tags */}
              {item.tags?.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center rounded-full border border-muted/40 bg-muted/30 px-2 py-0.5 text-[11px] leading-none text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* ações rápidas */}
          <div className="shrink-0 flex gap-2">
            <Button
              size="sm"
              variant="outline"
              className="h-8"
              onClick={() => onOpenHistory(item.id)}
              aria-label={`Abrir histórico de ${item.titulo}`}
            >
              Histórico
            </Button>
            <Button
              size="sm"
              className="h-8"
              onClick={() => onUpdateClick(item.id)}
              aria-label={`Atualizar valor de ${item.titulo}`}
            >
              Atualizar
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="mt-1 flex-1">
        <div className="grid gap-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Valor atual</span>
            <span className="font-medium text-foreground">
              {item.valorAtual != null ? brl(item.valorAtual) : "—"}
            </span>
          </div>

          {/* progresso (quando existir) */}
          {typeof progressPct === "number" && (
            <div>
              <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  Progresso {item.progresso?.atual}/{item.progresso?.total}
                </span>
                <span>{progressPct}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-foreground/80 transition-[width] duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Início</span>
            <span className="tabular-nums">
              {item.dataInicio
                ? new Date(item.dataInicio).toLocaleDateString("pt-BR")
                : "—"}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Última atualização</span>
            <span className="tabular-nums">
              {item.ultimaAtualizacao
                ? new Date(item.ultimaAtualizacao).toLocaleDateString("pt-BR")
                : "—"}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
