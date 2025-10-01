"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Users,
  LayoutDashboard,
  LineChart,
  UserPlus,
  Layers,
  NotebookText,
  Wallet,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Item = {
  label: string;
  href?: string;
  icon: React.ComponentType<{ className?: string }>;
  children?: { label: string; href: string }[];
};

const NAV: Item[] = [
  { label: "Clientes", href: "/clientes", icon: Users },
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Projeção", href: "/projecao", icon: LineChart },
  { label: "Prospects", href: "/prospects", icon: UserPlus },
  {
    label: "Consolidação",
    icon: Layers,
    children: [
      { label: "Bancos", href: "/consolidacao/bancos" },
      { label: "Corretoras", href: "/consolidacao/corretoras" },
    ],
  },
  {
    label: "CRM",
    icon: NotebookText,
    children: [
      { label: "Atividades", href: "/crm/atividades" },
      { label: "Pipelines", href: "/crm/pipelines" },
    ],
  },
  {
    label: "Captação",
    icon: NotebookText,
    children: [
      { label: "Campanhas", href: "/captacao/campanhas" },
      { label: "Leads", href: "/captacao/leads" },
    ],
  },
  {
    label: "Financeiro",
    icon: Wallet,
    children: [
      { label: "Receitas", href: "/financeiro/receitas" },
      { label: "Despesas", href: "/financeiro/despesas" },
    ],
  },
];

function NavItem({ item }: { item: Item }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const Icon = item.icon;

  const isActive =
    item.href && (pathname === item.href || pathname?.startsWith(item.href));

  return (
    <div>
      <div
        className={cn(
          "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors",
          "text-muted-foreground hover:text-foreground",
          isActive && "bg-white/5 text-foreground"
        )}
      >
        <Icon className="h-4 w-4 shrink-0" />
        {item.href ? (
          <Link className="flex-1" href={item.href}>
            {item.label}
          </Link>
        ) : (
          <button className="flex-1 text-left" onClick={() => setOpen((v) => !v)}>
            {item.label}
          </button>
        )}
        {item.children ? (
          <button
            aria-label="Abrir submenu"
            className={cn(
              "rounded-md p-1 transition-transform",
              open ? "rotate-180" : ""
            )}
            onClick={() => setOpen((v) => !v)}
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {item.children && open && (
        <div className="ml-8 mt-1 space-y-1">
          {item.children.map((c) => {
            const active = pathname?.startsWith(c.href);
            return (
              <Link
                key={c.href}
                href={c.href}
                className={cn(
                  "block rounded-lg px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground",
                  active && "bg-white/5 text-foreground"
                )}
              >
                {c.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40",
        "h-screen w-64",
        "border-r border-white/10",
        "bg-neutral-900/95 backdrop-blur supports-[backdrop-filter]:bg-neutral-900/75",
        "px-4 py-5"
      )}
    >
      {/* Logo / marca */}
      <div className="mb-6 flex items-center justify-center">
        <div className="rounded-full border border-amber-400/30 bg-gradient-to-r from-amber-500/20 to-red-500/20 px-4 py-1 text-sm font-medium text-amber-300">
          ✨ Anka
        </div>
      </div>

      {/* Itens */}
      <nav className="space-y-1">
        {NAV.map((it) => (
          <NavItem key={it.label} item={it} />
        ))}
      </nav>

      {/* Rodapé opcional */}
      <div className="absolute bottom-4 left-0 w-full px-4">
        <div className="rounded-lg border border-white/10 px-3 py-2 text-xs text-muted-foreground">
          v1.0 • dark
        </div>
      </div>
    </aside>
  );
}
