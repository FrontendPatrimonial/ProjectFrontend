"use client";

import { useMemo, useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import EditSimulationDialog from "@/components/EditSimulationDialog";
import type { Simulation } from "@/types/simulation";

const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("pt-BR");

function SimRow({
  s, onEdit, onNewVersion, onDelete
}: {
  s: Simulation;
  onEdit: () => void;
  onNewVersion: () => void;
  onDelete: () => void;
}) {
  const disabled = !!s.locked;
  return (
    <div className="flex items-center justify-between rounded-lg border px-3 py-2">
      <div className="text-sm">
        <div className="font-medium">
          {s.name} {s.version > 1 ? `(v${s.version})` : null}
          {s.locked && <span className="ml-2 text-xs text-muted-foreground">(travada)</span>}
        </div>
        <div className="text-xs text-muted-foreground">
          Início: {fmtDate(s.startDate)} • Taxa: {(s.rateReal * 100).toFixed(2)}% a.a.
        </div>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">…</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem disabled={disabled} onSelect={onEdit}>Editar</DropdownMenuItem>
          <DropdownMenuItem onSelect={onNewVersion}>Criar nova versão</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled={disabled} onSelect={onDelete}>Deletar</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

const LS_KEY = "sims";

export default function SimulationsSection() {
  // carregar do localStorage, senão usar mocks padrão
  const [sims, setSims] = useState<Simulation[]>(() => {
    if (typeof window === "undefined") return [
      { id: "s1-v1", name: "Plano original", version: 1, startDate: "2024-01-01", rateReal: 0.04 },
      { id: "s1-v2", name: "Plano original", version: 2, startDate: "2024-06-01", rateReal: 0.04 },
    ];
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) {
      return [
        { id: "s1-v1", name: "Plano original", version: 1, startDate: "2024-01-01", rateReal: 0.04 },
        { id: "s1-v2", name: "Plano original", version: 2, startDate: "2024-06-01", rateReal: 0.04 },
      ];
    }
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  });

  // salvar quando mudar
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(LS_KEY, JSON.stringify(sims));
    }
  }, [sims]);

  // “Situação Atual” = cópia da mais recente, data = hoje, travada
  const todayIso = new Date().toISOString();
  const latestByName = useMemo(() => {
    const by: Record<string, Simulation> = {};
    for (const s of sims) {
      if (!by[s.name] || s.version > by[s.name].version) by[s.name] = s;
    }
    return by;
  }, [sims]);

  const situacaoAtual: Simulation = {
    ...latestByName["Plano original"],
    id: "current",
    name: "Situação Atual",
    startDate: todayIso,
    locked: true,
  };

  // dialogs
  const [editOpen, setEditOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Simulation | null>(null);

  const handleAdd = () => {
    const base = latestByName["Plano original"] ?? sims[sims.length - 1];
    setEditTarget({
      ...base,
      id: "temp",
      name: "",
      version: 1,
    });
    setEditOpen(true);
  };

  const handleSubmit = (data: { name: string; startDate: string; rateReal: number }) => {
    const versions = sims.filter(s => s.name === data.name);
    const nextVersion = versions.length ? Math.max(...versions.map(s => s.version)) + 1 : 1;
    setSims(prev => [
      ...prev,
      { id: crypto.randomUUID(), name: data.name, version: nextVersion, startDate: data.startDate, rateReal: data.rateReal }
    ]);
  };

  return (
    <Card className="border-muted/40">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base">Simulações</CardTitle>
        <Button size="sm" onClick={handleAdd}>Adicionar simulação</Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Situação Atual (travada) */}
        <SimRow
          s={situacaoAtual}
          onEdit={() => {}}
          onNewVersion={() => {
            const base = latestByName["Plano original"];
            if (!base) return;
            const next = { ...base, id: crypto.randomUUID(), version: base.version + 1 };
            setSims(prev => [...prev, next]);
          }}
          onDelete={() => {}}
        />

        <div className="text-xs text-muted-foreground pt-2">Planos</div>
        {Object.values(latestByName).map((s) => (
          <SimRow
            key={s.id}
            s={s}
            onEdit={() => {
              setEditTarget(s);
              setEditOpen(true);
            }}
            onNewVersion={() => {
              const next = { ...s, id: crypto.randomUUID(), version: s.version + 1 };
              setSims(prev => [...prev, next]);
            }}
            onDelete={() => {
              setSims(prev => prev.filter(p => p.id !== s.id));
            }}
          />
        ))}

        {/* Dialog para editar/criar */}
        <EditSimulationDialog
          open={editOpen}
          onOpenChange={setEditOpen}
          initial={editTarget ? { name: editTarget.name, startDate: editTarget.startDate, rateReal: editTarget.rateReal } : undefined}
          onSubmit={handleSubmit}
          title={editTarget?.id === "temp" ? "Adicionar simulação" : "Editar simulação"}
        />
      </CardContent>
    </Card>
  );
}
