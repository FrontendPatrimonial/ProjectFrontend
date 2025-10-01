// src/server/db/mock.ts
import type { Allocation } from "@/types/allocation";

let allocations: Allocation[] = [
  {
    id: "a1",
    tipo: "Financeira",
    titulo: "CDB Banco Itaú",
    valorAtual: 1_000_000,
    dataInicio: "2024-06-20",
    ultimaAtualizacao: "2025-06-10",
    status: "Manual",
    tags: ["Financeira", "Manual"],
  },
  {
    id: "a2",
    tipo: "Financeira",
    titulo: "CDB Banco C6",
    valorAtual: 1_000_000,
    dataInicio: "2023-06-20",
    ultimaAtualizacao: "2025-08-10",
    status: "Manual",
    tags: ["Financeira", "Manual"],
  },
  {
    id: "a3",
    tipo: "Imobilizada",
    titulo: "Apartamento Vila Olímpia",
    valorAtual: 2_123_800,
    status: "$ Financiado",
    progresso: { atual: 14, total: 200 },
    tags: ["Imobilizada"],
  },
  {
    id: "a4",
    tipo: "Imobilizada",
    titulo: "Loja",
    valorAtual: 1_800_000,
    dataInicio: "2023-04-20",
    status: "Atualização única",
    tags: ["Imobilizada"],
  },
];

export function getAllocations() {
  return allocations;
}

export function getAllocation(id: string) {
  return allocations.find((a) => a.id === id) ?? null;
}

export function updateAllocationValue(id: string, valorAtual: number) {
  const idx = allocations.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  allocations[idx] = {
    ...allocations[idx],
    valorAtual,
    status: "Manual",
    ultimaAtualizacao: new Date().toISOString(),
  };
  return allocations[idx];
}

/** mocks auxiliares */
export type HistoryItem = {
  id: string;
  date: string;
  title: string;
  description?: string;
  kind: "alocacao" | "simulacao" | "seguro";
};

export const historyMock: HistoryItem[] = [
  { id: "h1", date: "2025-08-10", title: "Atualização de alocação — CDB Banco C6", description: "Valor ajustado para R$ 1.000.000", kind: "alocacao" },
  { id: "h2", date: "2025-06-10", title: "Atualização de alocação — CDB Banco Itaú", description: "Valor ajustado para R$ 1.000.000", kind: "alocacao" },
  { id: "h3", date: "2025-05-04", title: "Simulação — Versão 2 criada", description: "Plano original v2", kind: "simulacao" },
  { id: "h4", date: "2024-03-01", title: "Seguro contratado — Vida", description: "Prêmio mensal R$ 120", kind: "seguro" },
];

export type SimulationSummary = {
  id: string;
  name?: string;
  version?: number;
  startDate?: string;
  rateReal?: number;
  patrimonioFinal?: number;
  idadeAposentadoria?: number;
};

export const simulationsMock: SimulationSummary[] = [
  { id: "v1", name: "Versão 1", version: 1, startDate: "2025-02-01", rateReal: 0.04, patrimonioFinal: 4_132_500, idadeAposentadoria: 68 },
  { id: "v2", name: "Versão 2", version: 2, startDate: "2025-05-04", rateReal: 0.035, patrimonioFinal: 3_587_420, idadeAposentadoria: 68 },
];
