"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Suggestion = { id: string; texto: string };

export default function Suggestions({ items, onAccept }: {
  items: Suggestion[];
  onAccept?: (id: string) => void;
}) {
  return (
    <Card className="border-muted/40">
      <CardHeader>
        <CardTitle className="text-base">Sugestões</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((s) => (
          <div key={s.id} className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">{s.texto}</p>
            <Button
              className="rounded-lg"
              onClick={() => onAccept?.(s.id)}
            >
              Aceitar
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
