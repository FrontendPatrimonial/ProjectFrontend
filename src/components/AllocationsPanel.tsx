"use client";

import * as React from "react";
import AllocationCard from "@/components/AllocationCard";
import UpdateAllocationDialog from "@/components/UpdateAllocationDialog";
import AllocationHistoryDrawer from "@/components/AllocationHistoryDrawer";
import { Allocation } from "@/types/allocation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { brl } from "@/lib/format";
import { useUpdateAllocation } from "@/hooks/useAllocations";
import EmptyState from "@/components/EmptyState";

export default function AllocationsPanel({
  items,
  initialOpenHistoryId,
  initialOpenDialogId,
  onUiStateChange,
}: {
  items: Allocation[];
  initialOpenHistoryId?: string | null;
  initialOpenDialogId?: string | null;
  onUiStateChange?: (state: { allocation?: string; dialog?: "update" | null; history?: "open" | null }) => void;
}) {
  const [data, setData] = React.useState<Allocation[]>(items);

  // mutation para update
  const updateAlloc = useUpdateAllocation();

  // dialogs/drawer
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [drawerAllocationId, setDrawerAllocationId] = React.useState<string | null>(null);

  // abrir a partir da URL/estado inicial
  React.useEffect(() => {
    if (initialOpenHistoryId) {
      setDrawerAllocationId(initialOpenHistoryId);
      setDrawerOpen(true);
    }
    if (initialOpenDialogId) {
      setEditingId(initialOpenDialogId);
      setDialogOpen(true);
    }
  }, [initialOpenHistoryId, initialOpenDialogId]);

  // informar URL/estado externo quando a UI muda
  React.useEffect(() => {
    if (!onUiStateChange) return;

    if (dialogOpen && editingId) {
      onUiStateChange({ allocation: editingId, dialog: "update", history: null });
    } else if (drawerOpen && drawerAllocationId) {
      onUiStateChange({ allocation: drawerAllocationId, history: "open", dialog: null });
    } else {
      onUiStateChange({ allocation: undefined, dialog: null, history: null });
    }
  }, [dialogOpen, editingId, drawerOpen, drawerAllocationId, onUiStateChange]);

  // cálculo do total
  const total = React.useMemo(
    () => data.reduce((s, a) => s + (a.valorAtual ?? 0), 0),
    [data]
  );

  // Se quiser implementar filtros depois
  const filtered = data; // no momento, mostra tudo

  return (
    <div className="space-y-4">
      {/* Totais resumidos */}
      <Card className="border-muted/40">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Alocações</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Total alocado: <span className="font-medium text-foreground">{brl(total)}</span>
        </CardContent>
      </Card>

      {/* Grid de alocações */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 ? (
          <div className="col-span-full">
            <EmptyState
              title="Nenhuma alocação encontrada"
              note="Ajuste seus filtros para ver resultados."
            />
          </div>
        ) : (
          filtered.map((item) => (
            <AllocationCard
              key={item.id}
              item={item}
              onOpenHistory={(id) => {
                setDrawerAllocationId(id);
                setDrawerOpen(true);
              }}
              onUpdateClick={(id) => {
                setEditingId(id);
                setDialogOpen(true);
              }}
            />
          ))
        )}
      </div>

      {/* Modal de atualização */}
      <UpdateAllocationDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onConfirm={async (novoValor) => {
          if (!editingId) return;

          // 1. dispara a mutation
          await updateAlloc.mutateAsync({
            id: editingId,
            body: { valorAtual: novoValor },
          });

          // 2. fallback otimista enquanto não recarrega via react-query
          setData((prev) =>
            prev.map((it) =>
              it.id === editingId
                ? {
                    ...it,
                    valorAtual: novoValor,
                    ultimaAtualizacao: new Date().toISOString(),
                    status: "Manual",
                  }
                : it
            )
          );
        }}
      />

      {/* Drawer de histórico */}
      <AllocationHistoryDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        allocation={data.find((a) => a.id === drawerAllocationId) ?? null}
        records={[]} // Substituir por seus registros reais
      />
    </div>
  );
}
