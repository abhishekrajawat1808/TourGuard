import { Card } from "../ui";

export default function AnalyticsKPIs() {
  const KPIS = [
    { label: "Median response", value: "04:32" },
    { label: "% auto-prevented", value: "38%" },
    { label: "Fence breaches", value: "12" },
    { label: "Crowd redirects", value: "241" }
  ];
  return (
    <div className="grid md:grid-cols-4 gap-3">
      {KPIS.map((k) => (
        <Card key={k.label} className="p-4">
          <div className="text-2xl font-bold">{k.value}</div>
          <div className="text-sm text-muted-foreground">{k.label}</div>
        </Card>
      ))}
    </div>
  );
}


