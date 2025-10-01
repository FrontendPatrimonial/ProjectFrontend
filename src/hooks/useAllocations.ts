// src/hooks/useAllocations.ts
"use client";

import { useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import {
  GetAllocationsResponseSchema,
  PatchAllocationBody,
  PatchAllocationResponseSchema,
  type AllocationDTO,
} from "@/types/api";
import { qk } from "./keys";
import { notify } from "@/lib/notify";
import { parseApiError } from "@/lib/api-error";
import { adaptAllocations } from "@/adapters/allocation";
import type { Allocation } from "@/types/allocation";

/**
 * GET /allocations
 * v5: sem onError nas options → useEffect com isError/error
 */
export function useAllocations() {
  const q = useQuery<Allocation[], unknown>({
    queryKey: qk.allocations(),
    queryFn: async () => {
      const { data } = await api.get("/allocations");
      const parsed = GetAllocationsResponseSchema.parse(data); // AllocationDTO[]
      return adaptAllocations(parsed);                         // Allocation[]
    },
    staleTime: 30_000,
  });

  useEffect(() => {
    if (q.isError) notify.error(`Falha ao carregar alocações: ${parseApiError(q.error)}`);
  }, [q.isError, q.error]);

  return q;
}

/**
 * PATCH /allocations/:id
 * Optimistic update + toasts
 */
export function useUpdateAllocation() {
  const qc = useQueryClient();

  return useMutation<
    AllocationDTO,                         // retorno do PATCH (DTO)
    unknown,                               // erro
    { id: string; body: PatchAllocationBody }, // variáveis
    { prev?: Allocation[] | AllocationDTO[] }  // contexto (cache anterior)
  >({
    mutationFn: async ({ id, body }) => {
      const { data } = await api.patch(`/allocations/${id}`, body);
      return PatchAllocationResponseSchema.parse(data); // AllocationDTO
    },
    onMutate: async ({ id, body }) => {
      await qc.cancelQueries({ queryKey: qk.allocations() });
      const prev = qc.getQueryData<Allocation[] | AllocationDTO[]>(qk.allocations());

      // otimista: atualiza cache já adaptado (pode ser Allocation[] ou DTO[])
      qc.setQueryData<Allocation[] | AllocationDTO[]>(qk.allocations(), (old) => {
        if (!old) return old;
        return old.map((a: any) =>
          a.id === id
            ? {
                ...a,
                valorAtual: body.valorAtual,
                ultimaAtualizacao: new Date().toISOString(),
                status: "Manual",
              }
            : a
        );
      });

      return { prev };
    },
    onError: (err, _vars, ctx) => {
      if (ctx?.prev) qc.setQueryData(qk.allocations(), ctx.prev);
      notify.error(`Não foi possível atualizar: ${parseApiError(err)}`);
    },
    onSuccess: () => {
      notify.success("Alocação atualizada com sucesso.");
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: qk.allocations() });
    },
  });
}
