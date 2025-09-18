import { Card, Button, Badge } from "./ui";

export default function Pilot() {
  return (
    <div className="container py-16 md:py-24">
      <h2 className="text-2xl md:text-4xl font-bold mb-6">Pilot & rollout</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-xl">Apply for Pilot</h3>
          <p className="text-sm text-muted-foreground mt-2">
            Free for hackathons and universities. Prototype with your campus or local authority.
          </p>
          <div className="mt-3"><Badge variant="info">Rapid onboarding</Badge></div>
          <Button className="mt-4">Apply now</Button>
        </Card>
        <Card>
          <h3 className="font-semibold text-xl">City rollout</h3>
          <p className="text-sm text-muted-foreground mt-2">
            Integrate with existing 112/911 dispatch and CCTV. Operate citywide with analytics.
          </p>
          <div className="mt-3 flex gap-2"><Badge variant="success">Ready</Badge><Badge variant="info">Integrations</Badge></div>
          <a href="#contact"><Button className="mt-4" variant="outline">Contact us</Button></a>
        </Card>
      </div>
    </div>
  );
}


