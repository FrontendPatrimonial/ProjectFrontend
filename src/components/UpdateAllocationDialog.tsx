"use client";

import * as React from "react";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

/** Helpers de máscara/unmask BRL */
function onlyDigits(v: string) {
  return v.replace(/\D+/g, "");
}

function formatBRLFromDigits(digits: string) {
  if (!digits) return "";
  const n = (Number(digits) / 100).toFixed(2);
  const [int, frac] = n.split(".");
  const intFmt = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${intFmt},${frac}`;
}

function unformatBRL(v: string) {
  return Number(v.replace(/\./g, "").replace(",", "."));
}

/** Schema: valida string formatada */
const schema = z.object({
  valorAtual: z
    .string()
    .trim()
    .min(1, "Informe um valor")
    .refine(
      (s) =>
        /^\d{1,3}(\.\d{3})*(,\d{2})$/.test(s) || /^\d+(,\d{2})$/.test(s),
      "Valor inválido"
    )
    .refine((s) => unformatBRL(s) >= 0, "Deve ser ≥ 0"),
});

type FormValues = z.infer<typeof schema>;

export default function UpdateAllocationDialog({
  open,
  onOpenChange,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onConfirm: (valor: number) => Promise<void> | void;
}) {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { valorAtual: "" },
    mode: "onSubmit",
  });

  const [submitError, setSubmitError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!open) {
      reset({ valorAtual: "" });
      setSubmitError(null);
    }
  }, [open, reset]);

  const submit = async (values: FormValues) => {
    setSubmitError(null);
    try {
      const numeric = unformatBRL(values.valorAtual);
      await onConfirm(numeric); // mutation via hook
      onOpenChange(false);
    } catch (err) {
      const { parseApiError } = await import("@/lib/api-error");
      setSubmitError(parseApiError(err));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Atualizar valor</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(submit)} className="space-y-3">
          <div className="space-y-1.5">
            <label className="text-sm" htmlFor="valorAtual">
              Valor atual (R$)
            </label>
            <Controller
              control={control}
              name="valorAtual"
              render={({ field: { value, onChange, onBlur, ref } }) => (
                <Input
                  id="valorAtual"
                  inputMode="numeric"
                  placeholder="Ex.: 1.000.000,00"
                  ref={ref}
                  value={value}
                  onBlur={onBlur}
                  onChange={(e) => {
                    const digits = onlyDigits(e.target.value);
                    const masked = formatBRLFromDigits(digits);
                    onChange(masked);
                  }}
                />
              )}
            />
            {errors.valorAtual && (
              <p className="text-xs text-red-500">
                {errors.valorAtual.message}
              </p>
            )}
          </div>

          {submitError && (
            <p className="text-xs text-red-500">{submitError}</p>
          )}

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Salvando..." : "Salvar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
