"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type Allocation, type AllocationRecord } from "@/types/allocation";

const money = (n: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(n);

export default function AllocationHistoryDrawer({
  open,
  onOpenChange,
  allocation,
  records,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  allocation: Allocation | null;
  records: AllocationRecord[];
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* usando Dialog como “drawer” simples: conteúdo mais estreito alinhado à direita */}
      <DialogContent className="fixed right-0 top-0 h-screen w-full max-w-lg translate-x-0 translate-y-0 rounded-none border-l p-0">
        <DialogHeader className="px-6 py-4 border-b">
          <DialogTitle>
            Histórico — {allocation?.titulo ?? "—"}
          </DialogTitle>
        </DialogHeader>

        <div className="overflow-y-auto h-[calc(100vh-64px)] p-6 space-y-4">
          <Card className="border-muted/40">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Resumo</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
              <div className="flex items-center justify-between">
                <span>Tipo</span>
                <span className="text-foreground">{allocation?.tipo}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Valor atual</span>
                <span className="font-medium">
                  {allocation?.valorAtual != null ? money(allocation.valorAtual) : "—"}
                </span>
              </div>
              {allocation?.ultimaAtualizacao && (
                <div className="flex items-center justify-between">
                  <span>Última atualização</span>
                  <span>{new Date(allocation.ultimaAtualizacao).toLocaleDateString()}</span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-muted/40">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Registros</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {records.length === 0 && (
                <p className="text-sm text-muted-foreground">Sem registros.</p>
              )}

              <div className="space-y-2">
                {records
                  .slice()
                  .sort((a, b) => +new Date(b.date) - +new Date(a.date))
                  .map((r) => (
                  <div key={r.id} className="flex items-center justify-between rounded-lg border px-3 py-2">
                    <div className="text-sm">
                      <div className="font-medium">{money(r.value)}</div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(r.date).toLocaleDateString()}
                      </div>
                    </div>
                    {/* você pode colocar badges/ícones aqui futuramente */}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
