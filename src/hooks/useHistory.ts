"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { api } from "@/lib/api";
import { qk } from "./keys";
import { notify } from "@/lib/notify";
import { parseApiError } from "@/lib/api-error";

// DTO base (mantém compatibilidade com o que você já usa)
export const HistoryItemDTOSchema = z.object({
  id: z.string(),
  allocationId: z.string().optional(),
  kind: z.enum(["alocacao", "simulacao", "seguro", "sistema"]),
  title: z.string(),
  description: z.string().optional(),
  date: z.string(),
});
export type HistoryItemDTO = z.infer<typeof HistoryItemDTOSchema>;

// Resposta Paginada
const HistoryPageSchema = z.object({
  items: z.array(HistoryItemDTOSchema),
  page: z.number(),
  limit: z.number(),
  total: z.number(),
  totalPages: z.number(),
});
export type HistoryPage = z.infer<typeof HistoryPageSchema>;

type Params = {
  allocationId?: string;
  page?: number;
  limit?: number;
};

export function useHistory(params: Params = {}) {
  const { allocationId, page = 1, limit = 20 } = params;

  const q = useQuery<HistoryPage, unknown>({
    // Mantive seu qk.history() para não quebrar nada agora.
    // Se quiser cache por página/filtro, depois fazemos qk.history({ allocationId, page, limit }).
    queryKey: qk.history(),
    queryFn: async () => {
      const search = new URLSearchParams();
      if (allocationId) search.set("allocationId", allocationId);
      search.set("page", String(page));
      search.set("limit", String(limit));
      const { data } = await api.get(`/history?${search.toString()}`);
      return HistoryPageSchema.parse(data);
    },
    staleTime: 30_000,
  });

  useEffect(() => {
    if (q.isError) notify.error(`Falha ao carregar histórico: ${parseApiError(q.error)}`);
  }, [q.isError, q.error]);

  return q;
}
