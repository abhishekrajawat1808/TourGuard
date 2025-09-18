import { Card } from "./ui";

const TESTIMONIALS = [
  {
    role: "Tourist",
    quote:
      "The app warned me before I wandered into a protest zone. I stuck to the safe route and made it to my hotel quickly.",
    name: "Ananya, solo traveler"
  },
  {
    role: "City Ops",
    quote:
      "Geofence alerts let us proactively redirect foot traffic during the festival. Incidents dropped by 28% over the weekend.",
    name: "Pune Smart City Team"
  },
  {
    role: "Police Control Room",
    quote:
      "SOS comes with verified identity and live location, so dispatch is almost instant. We save minutes that matter.",
    name: "South Zone Command"
  }
];

export default function Testimonials() {
  return (
    <div className="container py-16 md:py-24">
      <h2 className="text-2xl md:text-4xl font-bold mb-8">What people say</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t) => (
          <Card key={t.name} className="p-6">
            <div className="text-amber-300">★★★★★</div>
            <p className="mt-3 text-sm">“{t.quote}”</p>
            <div className="mt-4 text-xs text-muted-foreground">{t.role}</div>
            <div className="text-sm font-medium">{t.name}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}


