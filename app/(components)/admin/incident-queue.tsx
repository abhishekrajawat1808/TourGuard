"use client";
import { useStore } from "@/lib/store";
import { Card, Button, Badge } from "../ui";

export default function IncidentQueue({ onOpen }: { onOpen: (id: string) => void }) {
  const { incidents } = useStore();
  const sorted = [...incidents].sort((a,b) => b.ts - a.ts);
  return (
    <Card>
      <h3 className="font-medium mb-2">Incident queue</h3>
      <ul className="space-y-2 text-sm">
        {sorted.map((i) => (
          <li key={i.id} className="flex items-center justify-between">
            <span className="truncate mr-2">{i.type} · P{i.priority} · {i.status}</span>
            <span className="flex items-center gap-2">
              <Badge variant={i.type === 'SOS' ? 'warning' : i.type === 'Fence' ? 'info' : 'default'}>{i.type}</Badge>
              <Button aria-label={`Details ${i.id}`} variant="outline" className="h-8 px-3" onClick={() => onOpen(i.id)}>Open</Button>
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}


