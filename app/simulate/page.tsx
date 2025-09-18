"use client";
import Simulation from "../(components)/simulation";

export default function SimulatePage() {
  return (
    <div className="min-h-[80vh] pt-24 container">
      <h1 className="text-3xl md:text-4xl font-bold mb-6">TourGuard Simulation</h1>
      <p className="text-muted-foreground mb-8 max-w-2xl">
        Explore the interactive flow for both citizens and authorities. This is a mock simulation with
        fake data to demonstrate the product behavior.
      </p>
      <Simulation fullscreen />
    </div>
  );
}


