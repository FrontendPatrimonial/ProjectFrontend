// src/adapters/allocation.ts
import { AllocationDTO } from "@/types/api";
import { Allocation } from "@/types/allocation";

/**
 * Converte AllocationDTO (pode ter null) -> Allocation (UI)
 * - Garante tipos estáveis para a UI (sem null)
 * - Define defaults seguros para campos potencialmente obrigatórios na UI
 */
export function adaptAllocation(dto: AllocationDTO): Allocation {
  return {
    id: dto.id,
    tipo: dto.tipo,
    titulo: dto.titulo,

    // números / datas: convertemos null -> undefined (UI normalmente trata como opcional)
    valorAtual: dto.valorAtual ?? undefined,
    dataInicio: dto.dataInicio ?? undefined,
    ultimaAtualizacao: dto.ultimaAtualizacao ?? undefined,

    // 🔧 status: se a UI exigir string obrigatória, fornecemos um fallback "—" (ou "Manual")
    status: dto.status ?? "—",

    // progresso: mantém indefinido se vier ausente
    progresso: dto.progresso
      ? { atual: dto.progresso.atual, total: dto.progresso.total }
      : undefined,

    // 🔧 tags: se a UI exigir string[] obrigatória, [] satisfaz; se for opcional, também é válido
    tags: dto.tags ?? [],
  } as Allocation;
}

/** Helper para listas */
export function adaptAllocations(list: AllocationDTO[]): Allocation[] {
  return list.map(adaptAllocation);
}
