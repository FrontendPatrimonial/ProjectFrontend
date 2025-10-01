"use client";

import * as React from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/Toaster";

export default function ShareViewButton({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const params = useSearchParams();

  const onCopy = async () => {
    try {
      const url = `${window.location.origin}${pathname}?${params.toString()}`;
      await navigator.clipboard.writeText(url);
      toast({ type: "success", message: "Link copiado para a área de transferência." });
    } catch {
      toast({ type: "error", message: "Não foi possível copiar o link." });
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      onClick={onCopy}
      className={`focus-ring ${className}`}
    >
      Compartilhar visão
    </Button>
  );
}
