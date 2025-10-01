// src/components/ProjectionChart.tsx
"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { brl } from "@/lib/format";

type Point = {
  ano: number;
  patrimonio: number;
  salario?: number;
  aposentadoria?: number;
  custoDeVida?: number;
};

export default function ProjectionChart({
  data,
  highlightYear,
  onYearClick,
}: {
  data: Point[];
  highlightYear?: number;
  onYearClick?: (year: number) => void;
}) {
  // séries ligadas/desligadas (persistidas)
  const [seriesOn, setSeriesOn] = React.useState<{
    patrimonio: boolean;
    renda: boolean; // inclui salario/aposentadoria
    custo: boolean;
  }>(() => {
    if (typeof window === "undefined") {
      return { patrimonio: true, renda: true, custo: true };
    }
    try {
      const raw = localStorage.getItem("chartSeries");
      if (!raw) return { patrimonio: true, renda: true, custo: true };
      const parsed = JSON.parse(raw);
      return {
        patrimonio: parsed?.patrimonio ?? true,
        renda: parsed?.renda ?? true,
        custo: parsed?.custo ?? true,
      };
    } catch {
      return { patrimonio: true, renda: true, custo: true };
    }
  });

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("chartSeries", JSON.stringify(seriesOn));
    }
  }, [seriesOn]);

  // derivar renda (salário/aposentadoria) em uma única chave para desenhar
  const normalized = React.useMemo(() => {
    return data.map((d) => ({
      ...d,
      renda: typeof d.salario === "number" ? d.salario : d.aposentadoria,
    }));
  }, [data]);

  // handlers do Legend
  const handleLegendClick = (o: any) => {
    const key = String(o.dataKey) as "patrimonio" | "renda" | "custoDeVida";
    if (key === "patrimonio") setSeriesOn((s) => ({ ...s, patrimonio: !s.patrimonio }));
    else if (key === "renda") setSeriesOn((s) => ({ ...s, renda: !s.renda }));
    else if (key === "custoDeVida")
      setSeriesOn((s) => ({ ...s, custo: !s.custo }));
  };

  return (
    <div className="card p-3">
      {/* Legend custom com toggles simples */}
      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
        <button
          type="button"
          onClick={() => setSeriesOn((s) => ({ ...s, patrimonio: !s.patrimonio }))}
          className={`rounded-md border px-2 py-1 ${
            seriesOn.patrimonio ? "" : "opacity-60"
          }`}
        >
          Patrimônio
        </button>
        <button
          type="button"
          onClick={() => setSeriesOn((s) => ({ ...s, renda: !s.renda }))}
          className={`rounded-md border px-2 py-1 ${seriesOn.renda ? "" : "opacity-60"}`}
        >
          Renda (Salário/Apos.)
        </button>
        <button
          type="button"
          onClick={() => setSeriesOn((s) => ({ ...s, custo: !s.custo }))}
          className={`rounded-md border px-2 py-1 ${seriesOn.custo ? "" : "opacity-60"}`}
        >
          Custo de Vida
        </button>
      </div>

      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={normalized}
            margin={{ top: 8, right: 16, left: 8, bottom: 8 }}
            onClick={(e: any) => {
              if (!onYearClick) return;
              const y = e?.activeLabel;
              if (typeof y === "number") onYearClick(y);
            }}
          >
            <CartesianGrid strokeDasharray="4 4" strokeOpacity={0.2} />
            <XAxis
              dataKey="ano"
              tickMargin={8}
              tick={{ fontSize: 12 }}
              axisLine={{ strokeOpacity: 0.2 }}
              tickLine={{ strokeOpacity: 0.2 }}
            />
            <YAxis
              tickMargin={8}
              tick={{ fontSize: 12 }}
              axisLine={{ strokeOpacity: 0.2 }}
              tickLine={{ strokeOpacity: 0.2 }}
              tickFormatter={(v) =>
                new Intl.NumberFormat("pt-BR", {
                  notation: "compact",
                  maximumFractionDigits: 1,
                }).format(Number(v))
              }
            />
            <Tooltip
              formatter={(value: any, name: any) => {
                if (typeof value === "number") return [brl(value), name];
                return [value, name];
              }}
              labelFormatter={(label) => `Ano ${label}`}
            />
            <Legend
              onClick={handleLegendClick}
              wrapperStyle={{ fontSize: 12 }}
              formatter={(v) =>
                v === "renda" ? "Renda (Salário/Apos.)" : v === "custoDeVida" ? "Custo de Vida" : "Patrimônio"
              }
            />

            {seriesOn.patrimonio && (
              <Line
                type="monotone"
                dataKey="patrimonio"
                name="patrimonio"
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
                strokeWidth={2}
              />
            )}

            {seriesOn.renda && (
              <Line
                type="monotone"
                dataKey="renda"
                name="renda"
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
                strokeWidth={2}
              />
            )}

            {seriesOn.custo && (
              <Line
                type="monotone"
                dataKey="custoDeVida"
                name="custoDeVida"
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
                strokeWidth={2}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* realce do ano selecionado (se existir) */}
      {typeof highlightYear === "number" && (
        <div className="mt-2 text-xs text-muted-foreground">
          Ano destacado: <span className="font-medium text-foreground">{highlightYear}</span>
        </div>
      )}
    </div>
  );
}
