"use client";
import RequireRole from "../(components)/require-role";
import UserTopbar from "../(components)/user/topbar";
import SafeRouteMini from "../(components)/user/safe-route-mini";
import SOSPanel from "../(components)/user/sos-panel";
import NearbyHelp from "../(components)/user/nearby-help";
import RiskFeed from "../(components)/user/risk-feed";
import DigitalID from "../(components)/user/digital-id";
import GuardianToggle from "../(components)/user/guardian-toggle";
import CheckinTimer from "../(components)/user/checkin-timer";
import FullRouteMap from "../(components)/modals/full-route-map";
import { useState } from "react";

export default function UserPage() {
  const [open, setOpen] = useState(false);
  const [centerId, setCenterId] = useState<string | undefined>(undefined);
  return (
    <RequireRole allow="user">
      <div className="container min-h-[70vh] pt-24">
        <UserTopbar />
        <div className="grid lg:grid-cols-3 gap-6 mt-6">
          <div className="space-y-6 lg:col-span-2">
            <SafeRouteMini onOpen={() => setOpen(true)} />
            <SOSPanel />
            <GuardianToggle />
            <CheckinTimer />
          </div>
          <div className="space-y-6">
            <NearbyHelp onOpenMap={(id) => { setCenterId(id); setOpen(true); }} />
            <RiskFeed />
            <DigitalID />
          </div>
        </div>
      </div>
      <FullRouteMap open={open} onOpenChange={setOpen} centerPlaceId={centerId} />
    </RequireRole>
  );
}


