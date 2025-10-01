export type AllocationType = "Financeira" | "Imobilizada";

export type Allocation = {
  id: string;
  tipo: AllocationType;
  titulo: string;
  valorAtual?: number;
  dataInicio?: string;          // ISO
  ultimaAtualizacao?: string;   // ISO
  status?: "Atualizado" | "Atualização única" | "Manual" | "$ Financiado";
  tags?: string[];
  progresso?: { atual: number; total: number };
};

export type AllocationRecord = {
  id: string;
  allocationId: string;
  date: string;   // ISO
  value: number;  // R$
};
