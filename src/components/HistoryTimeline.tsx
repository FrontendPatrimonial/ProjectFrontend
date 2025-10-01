// src/components/HistoryTimeline.tsx
"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { dateBR } from "@/lib/format";
import { motion } from "framer-motion";

export type TimelineItem = {
  id: string;
  date: string; // ISO
  title: string;
  description?: string;
  kind: "alocacao" | "simulacao" | "seguro";
};

export default function HistoryTimeline({ items }: { items: TimelineItem[] }) {
  const arr = React.useMemo(() => {
    const a = Array.isArray(items) ? [...items] : [];
    a.sort((x, y) => +new Date(y.date) - +new Date(x.date));
    return a;
  }, [items]);

  if (!arr.length) {
    return (
      <Card className="card">
        <CardContent className="p-6 text-sm text-muted-foreground">
          Nenhum evento no histórico.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {arr.map((it, i) => (
        <motion.div
          key={it.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.14, ease: "easeOut", delay: i * 0.02 }}
          className="card"
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-medium">{it.title}</div>
                {it.description && (
                  <div className="mt-1 text-xs text-muted-foreground">
                    {it.description}
                  </div>
                )}
              </div>
              <div className="shrink-0 text-xs text-muted-foreground">
                {dateBR(it.date)}
              </div>
            </div>
          </CardContent>
        </motion.div>
      ))}
    </div>
  );
}
