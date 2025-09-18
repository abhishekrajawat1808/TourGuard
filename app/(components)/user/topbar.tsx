"use client";
import dayjs from "dayjs";
import { useStore } from "@/lib/store";
import { Badge, Button } from "../ui";

export default function UserTopbar() {
  const { prefs, setLanguage } = useStore();
  const time = dayjs().format("ddd, DD MMM · HH:mm");
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <div className="text-lg font-semibold">Hi, traveler — Pune</div>
        <div className="text-sm text-muted-foreground">{time}</div>
      </div>
      <div className="flex items-center gap-3">
        <label className="text-sm" htmlFor="lang">Language</label>
        <select id="lang" aria-label="Language" className="bg-transparent border border-border rounded-md px-2 py-1 text-sm" value={prefs.language} onChange={(e) => setLanguage(e.target.value as any)}>
          <option value="English">English</option>
          <option value="Hindi">Hindi</option>
        </select>
        <Badge variant="success">Safe</Badge>
      </div>
    </div>
  );
}


