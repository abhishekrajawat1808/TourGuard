"use client";
import { Sheet, SheetTrigger, SheetContent, Button, Badge } from "../ui";
import { useStore } from "@/lib/store";

export default function IncidentDrawer({ openId, onClose }: { openId: string | null; onClose: () => void }) {
  const { incidents, assignUnit } = useStore();
  const inc = incidents.find(i => i.id === openId);
  return (
    <Sheet open={!!openId} onOpenChange={(v: boolean) => !v && onClose()}>
      <SheetContent side="right">
        {inc ? (
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{inc.type} – {inc.id}</h3>
              <Button aria-label="Close" variant="ghost" onClick={onClose}>Close</Button>
            </div>
            <div className="text-sm text-muted-foreground">{inc.summary}</div>
            <div className="mt-3 flex items-center gap-2">
              <Badge variant="info">P{inc.priority}</Badge>
              <Badge variant="warning">{inc.status}</Badge>
            </div>
            <div className="mt-4 h-40 rounded-md bg-muted flex items-center justify-center">Mini map</div>
            <div className="mt-4 flex items-center gap-2">
              <Button aria-label="Assign nearest" onClick={() => assignUnit(inc.id, 'U-1')}>Assign unit</Button>
              <Button aria-label="Resolve" variant="outline">Resolve</Button>
            </div>
            <div className="mt-4 text-xs text-muted-foreground">
              Privacy: PII masked · Audit trail enabled
            </div>
          </div>
        ) : (
          <div className="text-sm">No incident selected.</div>
        )}
      </SheetContent>
    </Sheet>
  );
}


