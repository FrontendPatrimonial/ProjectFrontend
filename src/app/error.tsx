"use client";
export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-7xl p-6 space-y-6">
      <div className="card p-6">
        <h2 className="text-base font-semibold">Algo deu errado</h2>
        <p className="mt-1 text-sm text-muted-foreground">{error.message || "Tente novamente."}</p>
        <button
          className="mt-4 rounded-md border px-3 py-1.5 text-sm hover:bg-muted"
          onClick={() => reset()}
        >
          Recarregar
        </button>
      </div>
    </main>
  );
}
