"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Insurance = {
  id: string;
  tipo: "Vida" | "Invalidez" | "Familiar" | string;
  nome: string;
  inicio: string;          // ISO
  duracaoMeses: number;
  premioMensal: number;    // R$
  valorSegurado: number;   // R$
};

function fmt(n: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(n);
}

export default function InsurancesList({ items }: { items: Insurance[] }) {
  return (
    <Card className="border-muted/40">
      <CardHeader>
        <CardTitle className="text-base">Seguros</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div className="grid grid-cols-12 gap-3 text-muted-foreground">
          <div className="col-span-3">Tipo</div>
          <div className="col-span-3">Nome</div>
          <div className="col-span-2">Início</div>
          <div className="col-span-2">Duração</div>
          <div className="col-span-1">Prêmio</div>
          <div className="col-span-1 text-right">Cobertura</div>
        </div>

        <div className="divide-y divide-border/50">
          {items.map((s) => (
            <div key={s.id} className="grid grid-cols-12 gap-3 py-2">
              <div className="col-span-3">{s.tipo}</div>
              <div className="col-span-3">{s.nome}</div>
              <div className="col-span-2">{new Date(s.inicio).toLocaleDateString()}</div>
              <div className="col-span-2">{s.duracaoMeses} meses</div>
              <div className="col-span-1">{fmt(s.premioMensal)}</div>
              <div className="col-span-1 text-right">{fmt(s.valorSegurado)}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
