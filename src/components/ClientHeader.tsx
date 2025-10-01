// src/components/ClientHeader.tsx
"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import ShareViewButton from "@/components/ShareViewButton";
import UserSelect from "@/components/UserSelect";
import { useUsers } from "@/hooks/useUsers";
import Skeleton from "@/components/Skeleton";

export default function ClientHeader() {
  const [userId, setUserId] = useState<string | undefined>(() => {
    if (typeof window === "undefined") return undefined;
    return localStorage.getItem("selectedUserId") ?? undefined;
  });

  const { data: users, isLoading, isError } = useUsers();

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (userId) {
        localStorage.setItem("selectedUserId", userId);
      } else {
        localStorage.removeItem("selectedUserId");
      }
    }
  }, [userId]);

  return (
    <header className="flex items-center justify-between">
      <div className="min-w-0">
        <h1 className="text-xl font-semibold leading-tight">
          Projeção Patrimonial
        </h1>
        <p className="mt-1 text-sm text-muted-foreground truncate">
          Acompanhe suas alocações, projeções e histórico em um só lugar
        </p>
      </div>

      <div className="flex items-center gap-2">
        {isLoading ? (
          <div className="w-[260px]">
            <Skeleton className="h-9 w-full rounded-full" />
          </div>
        ) : isError ? (
          <div className="text-sm text-red-400">
            Erro ao carregar usuários
          </div>
        ) : (
          <UserSelect
            options={(users ?? []).map((u) => ({ id: u.id, label: u.name }))}
            value={userId}
            onChange={setUserId}
            placeholder="Digite um nome"
          />
        )}

        <ShareViewButton />
        <ThemeToggle />
      </div>
    </header>
  );
}
