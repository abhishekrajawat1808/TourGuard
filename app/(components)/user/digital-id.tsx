"use client";
import { useEffect, useRef, useState } from "react";
import { Card, Button, Badge, Dialog, DialogContent, Input, Textarea } from "../ui";
import QRCode from "react-qr-code";
import dayjs from "dayjs";
import { downloadPngFromSvg, downloadSimplePdf } from "@/lib/qr";

type Profile = {
  id: string; name: string; email: string; phone: string; passport: string; bloodGroup?: string; allergies?: string; emergencyContacts?: { name: string; phone: string; }[]; verified?: boolean; lastCheckin?: number;
};

export default function DigitalID() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [latest, setLatest] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    fetch('/api/me').then(r => r.json()).then(setProfile);
    fetch('/api/checkins/latest').then(r => r.json()).then(d => setLatest(d.ts));
  }, []);

  const qrValue = profile ? JSON.stringify({ name: profile.name, id: profile.id || 'P-1', phone: profile.phone }) : '';

  async function downloadQR() {
    if (svgRef.current && profile) await downloadPngFromSvg(svgRef.current, 'TourGuard_QR.png');
  }
  async function downloadPDF() {
    if (svgRef.current && profile) await downloadSimplePdf(svgRef.current, { name: profile.name, id: profile.id || 'P-1' });
  }
  async function shareQR() {
    const url = `${location.origin}/api/id/${profile?.id || 'P-1'}`;
    await navigator.clipboard.writeText(url);
  }

  if (!profile) return <Card className="p-6"><div className="text-sm text-muted-foreground">Loading profile…</div></Card>;

  return (
    <Card className="p-4 glass">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-lg">{profile.name}</h3>
            {profile.verified ? <Badge variant="success">Verified</Badge> : <Badge variant="warning">Pending</Badge>}
          </div>
          <div className="text-sm text-muted-foreground">Passport/ID: {profile.passport}</div>
          <div className="text-sm">Email: <a href={`mailto:${profile.email}`} className="underline">{profile.email}</a></div>
          <div className="text-sm">Phone: <a href={`tel:${profile.phone}`} className="underline">{profile.phone}</a></div>
          {profile.bloodGroup && <div className="text-sm">Blood Group: {profile.bloodGroup}</div>}
          {profile.allergies && <div className="text-sm">Allergies: {profile.allergies}</div>}
          {latest && <div className="text-xs text-muted-foreground mt-1">Last check-in: {dayjs(latest).fromNow?.() || dayjs(latest).format('HH:mm')}</div>}
          <div className="mt-3">
            <div className="text-sm font-medium mb-1">Emergency contacts</div>
            <ul className="space-y-1 text-sm">
              {profile.emergencyContacts?.slice(0,2).map((c, i) => (
                <li key={i} className="flex items-center justify-between">
                  <span>{c.name}</span>
                  <a href={`tel:${c.phone}`}><Button aria-label={`Call ${c.name}`} className="h-8 px-3">Call</Button></a>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <Button aria-label="Update profile" variant="outline" onClick={() => setOpen(true)}>Update Profile</Button>
            <Button aria-label="Share QR" onClick={shareQR}>Share QR</Button>
          </div>
        </div>
        <div className="justify-self-end">
          <div className="rounded-xl p-3 bg-white">
            <QRCode value={qrValue} size={132} bgColor="#ffffff" fgColor="#000000" ref={svgRef as any} />
          </div>
          <div className="mt-2 flex items-center gap-2 justify-end">
            <Button aria-label="Download QR image" variant="outline" onClick={downloadQR}>Download QR</Button>
            <Button aria-label="Download PDF ID" onClick={downloadPDF}>Download PDF ID</Button>
          </div>
        </div>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <h4 className="font-semibold mb-2">Update Profile</h4>
          <div className="grid gap-2">
            <label className="text-sm" htmlFor="pname">Name</label>
            <Input id="pname" defaultValue={profile.name} />
            <label className="text-sm" htmlFor="pemail">Email</label>
            <Input id="pemail" type="email" defaultValue={profile.email} />
            <label className="text-sm" htmlFor="pphone">Phone</label>
            <Input id="pphone" defaultValue={profile.phone} />
            <label className="text-sm" htmlFor="ppass">Passport/ID</label>
            <Input id="ppass" defaultValue={profile.passport} />
            <label className="text-sm" htmlFor="pall">Allergies</label>
            <Textarea id="pall" defaultValue={profile.allergies || ''} />
            <div className="mt-2 text-xs text-muted-foreground">Demo only – not persisted.</div>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}


