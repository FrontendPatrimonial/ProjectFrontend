import { z } from "zod";

/** Allocation */
export const AllocationSchema = z.object({
  id: z.string(),
  tipo: z.enum(["Financeira", "Imobilizada"]),
  titulo: z.string(),
  valorAtual: z.number().nullable().optional(),
  dataInicio: z.string().nullable().optional(),        // ISO
  ultimaAtualizacao: z.string().nullable().optional(), // ISO
  status: z.string().nullable().optional(),
  progresso: z
    .object({
      atual: z.number(),
      total: z.number(),
    })
    .optional(),
  tags: z.array(z.string()).optional(),
});
export type AllocationDTO = z.infer<typeof AllocationSchema>;

export const GetAllocationsResponseSchema = z.array(AllocationSchema);

/** Atualização de alocação */
export const PatchAllocationBodySchema = z.object({
  valorAtual: z.number().nonnegative(),
});
export type PatchAllocationBody = z.infer<typeof PatchAllocationBodySchema>;

export const PatchAllocationResponseSchema = AllocationSchema;

/** History */
export const HistoryItemSchema = z.object({
  id: z.string(),
  date: z.string(), // ISO
  title: z.string(),
  description: z.string().optional(),
  kind: z.enum(["alocacao", "simulacao", "seguro"]),
});
export type HistoryItemDTO = z.infer<typeof HistoryItemSchema>;
export const GetHistoryResponseSchema = z.array(HistoryItemSchema);

/** Simulations */
export const SimulationSchema = z.object({
  id: z.string(),
  name: z.string().optional(),
  version: z.number().optional(),
  startDate: z.string().nullable().optional(), // ISO
  patrimonioFinal: z.number().nullable().optional(),
  idadeAposentadoria: z.number().nullable().optional(),
});
export type SimulationDTO = z.infer<typeof SimulationSchema>;
export const GetSimulationsResponseSchema = z.array(SimulationSchema);

/** Erro de API padronizado (opcional) */
export const ApiErrorSchema = z.object({
  message: z.string(),
  code: z.string().optional(),
  details: z.unknown().optional(),
});
export type ApiErrorDTO = z.infer<typeof ApiErrorSchema>;
