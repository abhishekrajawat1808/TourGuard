"use client";
import { useState } from "react";
import { Card, Input, Textarea, Button } from "./ui";

export default function Contact() {
  const [status, setStatus] = useState<string | null>(null);
  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("Submitted. We’ll get back within 2 business days.");
  }
  return (
    <div className="container py-16 md:py-24">
      <h2 className="text-2xl md:text-4xl font-bold mb-6">Contact</h2>
      <Card>
        <form onSubmit={onSubmit} className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm" htmlFor="name">Name</label>
            <Input id="name" name="name" required aria-label="Name" />
          </div>
          <div>
            <label className="text-sm" htmlFor="email">Email</label>
            <Input id="email" type="email" name="email" required aria-label="Email" />
          </div>
          <div>
            <label className="text-sm" htmlFor="org">Organization</label>
            <Input id="org" name="org" aria-label="Organization" />
          </div>
          <div>
            <label className="text-sm" htmlFor="city">City / Campus</label>
            <Input id="city" name="city" aria-label="City or campus" />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm" htmlFor="msg">Message</label>
            <Textarea id="msg" name="message" required rows={5} aria-label="Message" />
          </div>
          <div className="md:col-span-2 flex items-center gap-3">
            <Button aria-label="Submit contact form" type="submit">Send</Button>
            {status && <span className="text-sm text-muted-foreground">{status}</span>}
          </div>
          <div className="md:col-span-2 text-sm text-muted-foreground">
            WhatsApp: <a className="underline" href="tel:+10000000000">+1 000 000 0000</a> · Email: <a className="underline" href="mailto:hello@tourguard.app">hello@tourguard.app</a>
          </div>
        </form>
      </Card>
    </div>
  );
}


