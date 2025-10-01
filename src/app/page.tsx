// src/app/page.tsx
"use client";

import { useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import ClientHeader from "@/components/ClientHeader";
import NetWorthKpis from "@/components/NetWorthKpis";
import ProjectionChart from "@/components/ProjectionChart";
import InsurancesList from "@/components/InsurancesList";
import Suggestions from "@/components/Suggestions";
import SimulationsTable from "@/components/SimulationsTable";
import AllocationsPanel from "@/components/AllocationsPanel";
import { Allocation } from "@/types/allocation";
import SimulationsSection from "@/components/SimulationsSection";
import ProjectionDetails from "@/components/ProjectionDetails";
import HistoryTimeline, { type TimelineItem } from "@/components/HistoryTimeline";

import { useAllocations } from "@/hooks/useAllocations";
import { useHistory } from "@/hooks/useHistory";
import { useSimulations } from "@/hooks/useSimulations";
import { useUrlState } from "@/hooks/useUrlState";
import Skeleton from "@/components/Skeleton";
import SegmentedControl from "@/components/SegmentedControl";
import ShareViewButton from "@/components/ShareViewButton";
import { brl } from "@/lib/format";

// --- mocks da projeção (somente para o gráfico/tabela desta etapa)
const series = [
  { ano: 2025, patrimonio: 2679930, salario: 15000, custoDeVida: 8000 },
  { ano: 2035, patrimonio: 3173960, salario: 20000, custoDeVida: 10000 },
  { ano: 2045, patrimonio: 2173960, aposentadoria: 15000, custoDeVida: 12000 },
];

const kpis = {
  hoje: brl(2679930),
  y2035: brl(3173960),
  y2045: brl(2173960),
  varHoje: "+52,37%",
  var2035: "+18,37%",
  var2045: "+10,37%",
};

const insurances = [
  { id: "s1", tipo: "Vida", nome: "Seguro de Vida", inicio: "2024-03-01", duracaoMeses: 180, premioMensal: 120, valorSegurado: 500000 },
  { id: "s2", tipo: "Invalidez", nome: "Seguro de Invalidez", inicio: "2023-01-01", duracaoMeses: 60, premioMensal: 300, valorSegurado: 300000 },
];

const suggestions = [
  { id: "sg1", texto: "Economize R$ 4.110 por 24 meses para voltar ao plano original." },
  { id: "sg2", texto: "Adie sua aposentadoria em 2 anos para voltar ao plano original." },
];

const historyFallback: TimelineItem[] = [
  { id: "h1", date: "2025-08-10", title: "Atualização de alocação — CDB Banco C6", description: "Valor ajustado para R$ 1.000.000", kind: "alocacao" },
  { id: "h2", date: "2025-06-10", title: "Atualização de alocação — CDB Banco Itaú", description: "Valor ajustado para R$ 1.000.000", kind: "alocacao" },
  { id: "h3", date: "2025-05-04", title: "Simulação — Versão 2 criada", description: "Plano original v2", kind: "simulacao" },
  { id: "h4", date: "2024-03-01", title: "Seguro contratado — Vida", description: "Prêmio mensal R$ 120", kind: "seguro" },
];

export default function HomePage() {
  const { get, setMany } = useUrlState();

  // Estado inicial a partir da URL (?tab=&mode=&year=)
  const [activeTab, setActiveTab] = useState<"alocacoes" | "projecao" | "historico">(
    (get("tab") as any) ?? "projecao"
  );
  const [mode, setMode] = useState<"grafico" | "tabela" | "detalhes">(
    (get("mode") as any) ?? "grafico"
  );
  const [highlightYear, setHighlightYear] = useState<number | undefined>(() => {
    const y = get("year");
    return y ? Number(y) : undefined;
  });

  // Sincroniza alterações com a URL
  useEffect(() => {
    setMany({ tab: activeTab }, { replace: true });
  }, [activeTab, setMany]);

  useEffect(() => {
    setMany({ mode, year: highlightYear ?? null }, { replace: true });
  }, [mode, highlightYear, setMany]);

  // React Query
  const { data: allocationsApi, isLoading: allocLoading, error: allocError } = useAllocations();
  const { data: histData, isLoading: histLoading, error: histError } = useHistory();
  const { data: simsData, isLoading: simsLoading } = useSimulations();

  // Simplificação conforme solicitado
  const allocationItems: Allocation[] = allocationsApi ?? [];

  // Totais para “Detalhes”
  const totalFinanceiro =
    allocationItems.filter((a) => a.tipo === "Financeira")
      .reduce((s, a) => s + (a.valorAtual ?? 0), 0);

  const totalImobilizado =
    allocationItems.filter((a) => a.tipo === "Imobilizada")
      .reduce((s, a) => s + (a.valorAtual ?? 0), 0);

  // Mapa versão -> ano (quando clicar numa simulação)
  const versionToYear: Record<string, number> = { v1: 2035, v2: 2045 };

  return (
    <main className="mx-auto max-w-7xl p-6 space-y-6">
      <ClientHeader />

      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as typeof activeTab)}
        className="space-y-4"
      >
        <TabsList>
          <TabsTrigger value="alocacoes">Alocações</TabsTrigger>
          <TabsTrigger value="projecao">Projeção</TabsTrigger>
          <TabsTrigger value="historico">Histórico</TabsTrigger>
        </TabsList>

        {/* Alocações */}
        <TabsContent value="alocacoes" className="space-y-4">
          {allocLoading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="card p-4">
                  <Skeleton className="mb-3 h-5 w-2/3" />
                  <Skeleton className="mb-2 h-4 w-1/2" />
                  <Skeleton className="h-4 w-1/3" />
                </div>
              ))}
            </div>
          ) : allocError ? (
            <Card className="card p-4 text-sm">
              Não foi possível carregar as alocações.
            </Card>
          ) : (
            <AllocationsPanel items={allocationItems} />
          )}
        </TabsContent>

        {/* Projeção */}
        <TabsContent value="projecao" className="space-y-4">
          <SimulationsSection />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <NetWorthKpis {...kpis} />

            <div className="flex items-center gap-2">
              <SegmentedControl
                options={[
                  { label: "Gráfico", value: "grafico" },
                  { label: "Tabela", value: "tabela" },
                  { label: "Detalhes", value: "detalhes" },
                ]}
                value={mode}
                onChange={(m) => setMode(m as typeof mode)}
              />
              <ShareViewButton />
            </div>
          </div>

          {mode === "grafico" && (
            <ProjectionChart
              data={series}
              highlightYear={highlightYear}
              onYearClick={(y) => setHighlightYear(y)}
            />
          )}

          {mode === "tabela" && (
            <Card className="card">
              <CardHeader>
                <CardTitle className="text-base">Tabela da Projeção</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <div className="grid grid-cols-12 gap-3 text-muted-foreground">
                  <div className="col-span-3">Ano</div>
                  <div className="col-span-3">Patrimônio</div>
                  <div className="col-span-3">Renda (Salário/Apos.)</div>
                  <div className="col-span-3">Custo de Vida</div>
                </div>
                <div className="divide-y divide-border/50">
                  {series.map((p) => (
                    <div key={p.ano} className="grid grid-cols-12 gap-3 py-2">
                      <div className="col-span-3">{p.ano}</div>
                      <div className="col-span-3">{brl(p.patrimonio)}</div>
                      <div className="col-span-3">
                        {typeof p.salario === "number"
                          ? brl(p.salario)
                          : typeof p.aposentadoria === "number"
                          ? brl(p.aposentadoria)
                          : "—"}
                      </div>
                      <div className="col-span-3">
                        {typeof p.custoDeVida === "number" ? brl(p.custoDeVida) : "—"}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {mode === "detalhes" && (
            <ProjectionDetails
              totalFinanceiro={totalFinanceiro}
              totalImobilizado={totalImobilizado}
              observacao="Total sem seguros"
            />
          )}

          <InsurancesList items={insurances} />

          {/* Simulações */}
          {!simsLoading ? (
            <SimulationsTable
              items={(simsData ?? []).map((s) => ({
                id: s.id,
                data: s.startDate ?? "",
                patrimonioFinal: s.patrimonioFinal ?? 0,
                idadeAposentadoria: s.idadeAposentadoria ?? 0,
                rotulo: s.name ?? (s.version ? `Versão ${s.version}` : "Versão"),
              }))}
              onOpenChart={(id) => {
                const year = versionToYear[id];
                setHighlightYear(year ?? undefined);
                setMode("grafico");
              }}
            />
          ) : (
            <div className="card p-4">
              <Skeleton className="mb-2 h-4 w-1/4" />
              <Skeleton className="mb-2 h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          )}
        </TabsContent>

        {/* Histórico */}
        <TabsContent value="historico" className="space-y-4">
          {histLoading ? (
            <div className="card p-4">
              <Skeleton className="mb-2 h-4 w-1/3" />
              <Skeleton className="mb-2 h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ) : histError ? (
            <HistoryTimeline items={historyFallback} />
          ) : (
            <HistoryTimeline items={(histData as any) ?? []} />
          )}
        </TabsContent>
      </Tabs>
    </main>
  );
}
