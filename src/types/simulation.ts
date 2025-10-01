export type Simulation = {
  id: string;
  name: string;        // ex.: "Plano original"
  version: number;     // 1, 2, 3...
  startDate: string;   // ISO
  rateReal: number;    // 0.04 = 4% a.a.
  locked?: boolean;    // usar em "Situação Atual"
};
