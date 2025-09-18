import { Card } from "./ui";
import { ReactNode } from "react";

export default function StepCard({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <Card className="relative">
      <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center text-sm font-bold">
        {number}
      </div>
      <h3 className="font-semibold mb-1">{title}</h3>
      <div className="text-sm text-muted-foreground">{children}</div>
    </Card>
  );
}


