import { Card, Badge } from "../ui";
import { riskFeed } from "@/lib/mock";
import dayjs from "dayjs";

export default function RiskFeed() {
  return (
    <Card>
      <h3 className="font-medium mb-3">Local advisories</h3>
      <ul className="space-y-2 text-sm">
        {riskFeed.map((r) => (
          <li key={r.id} className="flex items-center justify-between">
            <span className="truncate mr-3">{r.message}</span>
            <span className="flex items-center gap-2">
              <Badge variant={r.kind === 'Official' ? 'info' : r.kind === 'System' ? 'warning' : 'default'}>{r.kind}</Badge>
              <span className="text-muted-foreground">{dayjs(r.ts).fromNow?.() || dayjs(r.ts).format('HH:mm')}</span>
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}


