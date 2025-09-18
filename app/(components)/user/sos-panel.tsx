"use client";
import { useEffect, useRef, useState } from "react";
import { Card, Button, Badge } from "../ui";

export default function SOSPanel() {
  const [pressing, setPressing] = useState(false);
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState<"idle" | "countdown" | "timeline">("idle");
  const [share, setShare] = useState(true);
  const holdRef = useRef<number | null>(null);

  function onDown() {
    setPressing(true);
    setStatus("countdown");
    setCount(3);
  }
  function onUp() {
    setPressing(false);
    if (holdRef.current) { window.clearInterval(holdRef.current); holdRef.current = null; }
  }

  useEffect(() => {
    if (status === "countdown") {
      holdRef.current = window.setInterval(() => setCount((c) => {
        if (c <= 1) { window.clearInterval(holdRef.current!); holdRef.current = null; setStatus("timeline"); return 0; }
        return c - 1;
      }), 500);
    }
    return () => { if (holdRef.current) { window.clearInterval(holdRef.current); holdRef.current = null; } };
  }, [status]);

  return (
    <Card>
      <div className="grid md:grid-cols-2 gap-4 items-center">
        <div className="flex flex-col items-center gap-2">
          <button aria-label="Hold to send SOS" onMouseDown={onDown} onMouseUp={onUp} onTouchStart={onDown} onTouchEnd={onUp} className="w-40 h-40 rounded-full bg-red-600 text-white text-xl font-bold flex items-center justify-center shadow-lg focus-visible:ring-2">
            {status === "countdown" ? count : "SOS"}
          </button>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={share} onChange={(e) => setShare(e.target.checked)} /> Share live location
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" defaultChecked /> Notify trusted contacts
          </label>
        </div>
        <div>
          <h3 className="font-medium mb-2">Status</h3>
          {status !== "timeline" ? (
            <div className="text-sm text-muted-foreground">Press and hold for 1.5s to trigger.</div>
          ) : (
            <ol className="text-sm space-y-2">
              <li><Badge variant="warning">SOS sent</Badge></li>
              <li><Badge variant="info">Unit assigned</Badge></li>
              <li><Badge variant="info">On the way</Badge></li>
              <li><Badge variant="success">Resolved</Badge></li>
            </ol>
          )}
        </div>
      </div>
    </Card>
  );
}


