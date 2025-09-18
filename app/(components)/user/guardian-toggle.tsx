"use client";
import { useEffect, useRef, useState } from "react";
import { Card } from "../ui";

export default function GuardianToggle() {
  const [on, setOn] = useState(false);
  const timer = useRef<any>(null);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!on) { if (timer.current) clearInterval(timer.current); return; }
    timer.current = setInterval(() => {
      setMsg("Stay on lit streets; crowd density rising 500m ahead");
      try { new AudioContext().resume(); } catch {}
    }, 10000);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [on]);

  return (
    <Card>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} aria-label="Enable Guardian Mode" />
        Guardian Mode (voice hints)
      </label>
      {msg && <div className="mt-2 text-xs text-muted-foreground">{msg}</div>}
    </Card>
  );
}


