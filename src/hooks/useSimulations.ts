"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { api } from "@/lib/api";
import { qk } from "./keys";
import { notify } from "@/lib/notify";
import { parseApiError } from "@/lib/api-error";

export const SimulationDTOSchema = z.object({
  id: z.string(),
  data: z.string(),
  patrimonioFinal: z.number(),
  idadeAposentadoria: z.number(),
  rotulo: z.string(),
});
export type SimulationDTO = z.infer<typeof SimulationDTOSchema>;

const SimulationsPageSchema = z.object({
  items: z.array(SimulationDTOSchema),
  page: z.number(),
  limit: z.number(),
  total: z.number(),
  totalPages: z.number(),
});
export type SimulationsPage = z.infer<typeof SimulationsPageSchema>;

type Params = { page?: number; limit?: number };

export function useSimulations({ page = 1, limit = 20 }: Params = {}) {
  const q = useQuery<SimulationsPage, unknown>({
    queryKey: qk.simulations(), // idem: mantido simples
    queryFn: async () => {
      const { data } = await api.get(`/simulations?page=${page}&limit=${limit}`);
      return SimulationsPageSchema.parse(data);
    },
    staleTime: 30_000,
  });

  useEffect(() => {
    if (q.isError) notify.error(`Falha ao carregar simulações: ${parseApiError(q.error)}`);
  }, [q.isError, q.error]);

  return q;
}
