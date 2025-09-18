import { Card, Button } from "../ui";
import { nearbyHelp } from "@/lib/mock";

export default function NearbyHelp({ onOpenMap }: { onOpenMap?: (placeId: string) => void }) {
  return (
    <Card>
      <h3 className="font-medium mb-3">Nearby help</h3>
      <ul className="space-y-2 text-sm">
        {nearbyHelp.map((n) => (
          <li key={n.id} className="flex items-center justify-between">
            <span>{n.name} · {n.km.toFixed(1)} km</span>
            {n.type === 'call' && n.phone ? (
              <a href={`tel:${n.phone}`} title={`Call ${n.name}`}><Button aria-label={`Call ${n.name}`} className="h-8 px-3">Call</Button></a>
            ) : (
              <Button aria-label={`Open map for ${n.name}`} title={`Open map for ${n.name}`} variant="outline" className="h-8 px-3" onClick={() => onOpenMap?.(n.id)}>Map</Button>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}


