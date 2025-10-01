"use client";

import { useState, type ChangeEvent } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { Simulation } from "@/types/simulation";

type Props = {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  initial?: Pick<Simulation, "name" | "startDate" | "rateReal">;
  onSubmit: (data: { name: string; startDate: string; rateReal: number }) => void;
  title?: string;
};

export default function EditSimulationDialog({
  open, onOpenChange, initial, onSubmit, title = "Editar simulação",
}: Props) {
  const [name, setName] = useState(initial?.name ?? "");
  const [startDate, setStartDate] = useState(initial?.startDate?.slice(0,10) ?? new Date().toISOString().slice(0,10));
  const [rate, setRate] = useState(String(initial?.rateReal ?? 0.04));

  // reset when open changes
  // (simples para o nosso caso)
  if (open && initial && name !== initial.name) {
    setName(initial.name);
    setStartDate(initial.startDate.slice(0,10));
    setRate(String(initial.rateReal));
  }

  const handleSubmit = () => {
    const parsed = Number(String(rate).replace(",", "."));
    if (!Number.isFinite(parsed)) return;
    onSubmit({ name: name.trim(), startDate, rateReal: parsed });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <div className="grid gap-2">
            <Label htmlFor="name">Nome</Label>
            <Input id="name" value={name} onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="start">Data de início</Label>
            <Input id="start" type="date" value={startDate} onChange={(e: ChangeEvent<HTMLInputElement>) => setStartDate(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="rate">Taxa real (a.a.)</Label>
            <Input id="rate" placeholder="0.04" value={rate} onChange={(e: ChangeEvent<HTMLInputElement>) => setRate(e.target.value)} />
            <p className="text-xs text-muted-foreground">Ex.: 0.04 = 4% a.a.</p>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button onClick={handleSubmit}>Salvar</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
