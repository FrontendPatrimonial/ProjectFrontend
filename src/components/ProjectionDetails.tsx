"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const fmtBRL = (n: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(n);

type Props = {
  totalFinanceiro: number;
  totalImobilizado: number;
  observacao?: string; // ex.: "Total sem seguros"
};

export default function ProjectionDetails({
  totalFinanceiro,
  totalImobilizado,
  observacao = "Total sem seguros",
}: Props) {
  const total = totalFinanceiro + totalImobilizado;

  return (
    <Card className="border-muted/40">
      <CardHeader>
        <CardTitle className="text-base">Detalhes do Patrimônio</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border p-4">
          <div className="text-sm text-muted-foreground">Financeiro</div>
          <div className="text-xl font-semibold">{fmtBRL(totalFinanceiro)}</div>
        </div>
        <div className="rounded-xl border p-4">
          <div className="text-sm text-muted-foreground">Imobilizado</div>
          <div className="text-xl font-semibold">{fmtBRL(totalImobilizado)}</div>
        </div>
        <div className="rounded-xl border p-4">
          <div className="text-sm text-muted-foreground">{observacao}</div>
          <div className="text-xl font-semibold">{fmtBRL(total)}</div>
        </div>
      </CardContent>
    </Card>
  );
}
