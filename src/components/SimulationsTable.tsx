// src/components/SimulationsTable.tsx
"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { brl, dateBR } from "@/lib/format";
import { motion } from "framer-motion";

type Item = {
  id: string;
  data: string; // ISO
  patrimonioFinal: number;
  idadeAposentadoria: number;
  rotulo: string;
};

export default function SimulationsTable({
  items,
  onOpenChart,
}: {
  items: Item[];
  onOpenChart: (id: string) => void;
}) {
  const arr = Array.isArray(items) ? items.slice() : [];
  if (!arr.length) {
    return (
      <Card className="card">
        <CardContent className="p-6 text-sm text-muted-foreground">
          Nenhuma simulação disponível.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="card">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Simulações</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="grid grid-cols-12 px-4 pb-2 text-xs text-muted-foreground">
          <div className="col-span-3">Versão</div>
          <div className="col-span-3">Data</div>
          <div className="col-span-3">Patrimônio final</div>
          <div className="col-span-2">Idade apos.</div>
          <div className="col-span-1 text-right">Ação</div>
        </div>

        <div className="divide-y divide-border/50">
          {arr.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.14, ease: "easeOut", delay: i * 0.02 }}
              className="grid grid-cols-12 items-center gap-3 px-4 py-3 text-sm"
            >
              <div className="col-span-3 font-medium truncate">{s.rotulo}</div>
              <div className="col-span-3 text-muted-foreground">{dateBR(s.data)}</div>
              <div className="col-span-3">{brl(s.patrimonioFinal)}</div>
              <div className="col-span-2">{s.idadeAposentadoria || "—"}</div>
              <div className="col-span-1 flex justify-end">
                <Button
                  size="sm"
                  onClick={() => onOpenChart(s.id)}
                  aria-label={`Abrir gráfico da ${s.rotulo}`}
                >
                  Abrir
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
