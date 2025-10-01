// src/components/NetWorthKpis.tsx
"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { brl } from "@/lib/format";
import { motion, MotionProps } from "framer-motion";

type Props = {
  hoje: string | number;
  y2035: string | number;
  y2045: string | number;
  varHoje?: string;
  var2035?: string;
  var2045?: string;
};

const itemAnim: MotionProps = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.18, ease: "easeOut" },
};

export default function NetWorthKpis(props: Props) {
  const parseBRL = (v: string | number) =>
    typeof v === "number" ? brl(v) : v;

  const items = [
    { label: "Hoje", value: parseBRL(props.hoje), delta: props.varHoje },
    { label: "2035", value: parseBRL(props.y2035), delta: props.var2035 },
    { label: "2045", value: parseBRL(props.y2045), delta: props.var2045 },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {items.map((it) => (
        <motion.div key={it.label} {...itemAnim}>
          <Card className="card">
            <CardContent className="p-4">
              <div className="text-xs text-muted-foreground">{it.label}</div>
              <div className="mt-1 text-lg font-semibold">{it.value}</div>
              {it.delta && (
                <div className="mt-0.5 text-xs text-emerald-500">{it.delta}</div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
