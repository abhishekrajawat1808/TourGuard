import { Card } from "../ui";

export default function AdminExtras() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <OpsKpis />
      <CityConditions />
    </div>
  );
}

function OpsKpis() {
  const items = [
    { label: "Auto-prevented", value: 37, delta: +5 },
    { label: "Median response", value: "04:28", delta: -6 },
    { label: "Fence breaches", value: 12, delta: +2 },
    { label: "Crowd redirects", value: 241, delta: +18 }
  ];
  return (
    <Card className="p-4">
      <h3 className="font-medium mb-3">Ops KPIs (Today)</h3>
      <div className="grid sm:grid-cols-2 gap-3">
        {items.map((k) => (
          <div key={k.label} className="glass rounded-md p-3">
            <div className="text-xl font-semibold">{k.value}<span className="text-sm ml-1 text-muted-foreground">{typeof k.value === 'number' && k.label.includes('%') ? '%' : ''}</span></div>
            <div className="text-xs text-muted-foreground">{k.label}</div>
            <div className={`text-xs mt-1 ${k.delta >= 0 ? 'text-green-400' : 'text-red-400'}`}>{k.delta >= 0 ? '+' : ''}{k.delta}</div>
            <Sparkline />
          </div>
        ))}
      </div>
    </Card>
  );
}

function Sparkline() {
  const points = new Array(20).fill(0).map((_, i) => 10 + Math.round(Math.sin(i/2)*6 + Math.random()*3));
  const d = points.map((y, i) => `${i*6},${20 - y}`).join(' ');
  return (
    <svg viewBox="0 0 120 20" className="mt-2 w-full h-6">
      <polyline points={d} fill="none" stroke="#6B5CF6" strokeWidth="2" />
    </svg>
  );
}

function CityConditions() {
  return (
    <Card className="p-4">
      <h3 className="font-medium mb-3">City conditions</h3>
      <div className="grid grid-cols-3 gap-3 text-sm">
        <div>
          <div className="text-xs text-muted-foreground">Weather</div>
          <div>28°C</div>
          <div className="text-xs text-muted-foreground">Rain 30% · Wind 9 km/h</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">Crowd index</div>
          <div className="h-2 bg-muted rounded-full overflow-hidden mt-1"><div className="h-full bg-brand" style={{ width: '62%' }} /></div>
          <div className="text-xs mt-1">62/100</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">Notable events</div>
          <ul className="list-disc ml-4">
            <li>Marathon prep</li>
            <li>Market fair</li>
          </ul>
        </div>
      </div>
    </Card>
  );
}
