export default function EmptyState({
  title = "Nada por aqui",
  note,
}: { title?: string; note?: string }) {
  return (
    <div className="card p-6 text-center text-sm text-muted-foreground">
      <div className="mb-1 font-medium text-foreground">{title}</div>
      {note ? <div>{note}</div> : null}
    </div>
  );
}
