"use client";
import { useEffect, useState } from "react";
import { Card, Button } from "../ui";

export default function CheckinTimer() {
  const [mins, setMins] = useState(30);
  const [active, setActive] = useState(false);
  const [banner, setBanner] = useState(false);

  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => { setBanner(true); setActive(false); }, mins * 60 * 1000);
    return () => clearTimeout(t);
  }, [active, mins]);

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <div className="font-medium">Check-in Timer</div>
          <div className="text-sm text-muted-foreground">We’ll check on you in {mins} mins</div>
        </div>
        <div className="flex items-center gap-2">
          <input type="number" min={5} max={180} value={mins} onChange={(e) => setMins(Number(e.target.value))} className="w-20 bg-transparent border border-border rounded-md px-2 py-1 text-sm" />
          {active ? (
            <Button aria-label="Cancel check-in" variant="outline" onClick={() => setActive(false)}>Cancel</Button>
          ) : (
            <Button aria-label="Start check-in" onClick={() => setActive(true)}>Start</Button>
          )}
        </div>
      </div>
      {banner && (
        <div className="mt-3 text-sm bg-amber-500/20 text-amber-200 rounded-md px-3 py-2" role="status">
          Alert sent to trusted contact (demo). <button className="underline" onClick={() => setBanner(false)} aria-label="Dismiss">Dismiss</button>
        </div>
      )}
    </Card>
  );
}


