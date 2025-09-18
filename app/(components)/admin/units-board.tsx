"use client";
import { useStore } from "@/lib/store";
import { Card, Badge } from "../ui";

export default function UnitsBoard() {
  const { units } = useStore();
  return (
    <Card>
      <h3 className="font-medium mb-2">Units</h3>
      <div className="grid sm:grid-cols-3 md:grid-cols-4 gap-3">
        {units.map((u) => (
          <div key={u.id} className="glass rounded-md p-3">
            <div className="flex items-center justify-between text-sm font-medium">
              <span>{u.name}</span>
              <Badge variant={u.status === 'Available' ? 'success' : u.status === 'Busy' ? 'warning' : 'default'}>{u.status}</Badge>
            </div>
            <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-brand" style={{ width: `${u.utilization}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}


