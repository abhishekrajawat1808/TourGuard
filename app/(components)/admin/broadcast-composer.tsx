"use client";
import { useState } from "react";
import { Card, Button, Input, Textarea, Badge } from "../ui";

export default function BroadcastComposer() {
  const [title, setTitle] = useState("");
  const [msg, setMsg] = useState("");
  const [aud, setAud] = useState("All");
  const [sent, setSent] = useState<string | null>(null);
  function send() {
    setSent("Delivered to 5,431 devices (demo)");
  }
  return (
    <Card>
      <h3 className="font-medium mb-2">Broadcast advisory</h3>
      <div className="grid gap-2">
        <label className="text-sm" htmlFor="bt">Title</label>
        <Input id="bt" value={title} onChange={(e) => setTitle(e.target.value)} />
        <label className="text-sm" htmlFor="bm">Message</label>
        <Textarea id="bm" rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} />
        <label className="text-sm" htmlFor="aud">Audience</label>
        <select id="aud" className="bg-transparent border border-border rounded-md px-2 py-1 text-sm" value={aud} onChange={(e) => setAud(e.target.value)}>
          <option>All</option>
          <option>Zone</option>
          <option>Language</option>
        </select>
        <div className="flex items-center gap-2 mt-2">
          <Button aria-label="Preview broadcast" variant="outline">Preview</Button>
          <Button aria-label="Send broadcast" onClick={send}>Send</Button>
          {sent && <Badge variant="success">{sent}</Badge>}
        </div>
      </div>
    </Card>
  );
}


