"use client";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "./ui";

const QA = [
  { q: "Does it work offline?", a: "Critical features cache locally and sync when online. Risk maps degrade gracefully." },
  { q: "What about privacy?", a: "End-to-end TLS, minimum retention, role-based access, and audit logs." },
  { q: "Phone switched off?", a: "SOS requires power, but geofence advisories are cached for when you’re back online." },
  { q: "Is data secure?", a: "All data in transit is encrypted. Sensitive fields are tokenized at rest." },
  { q: "How do authorities connect?", a: "Through a secure bridge to verified city systems and control rooms." },
  { q: "Languages supported?", a: "10+: Hindi, English, Marathi, Bengali, Tamil, Telugu, Gujarati, Kannada, Punjabi, Urdu." },
  { q: "Does it need new hardware?", a: "No. Works on phones you already have." },
  { q: "Integrations?", a: "Dispatch (112/911), GIS, and CCTV metadata where permitted." }
];

export default function FAQ() {
  return (
    <div className="container py-16 md:py-24">
      <h2 className="text-2xl md:text-4xl font-bold mb-6">FAQ</h2>
      <Accordion type="single" collapsible className="space-y-2">
        {QA.map((item, i) => (
          <AccordionItem key={i} value={`item-${i}`}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}


