export default function MarqueeLogos() {
  const items = ["SmartCity Labs", "Urban Ops", "SafetyNet", "World Tourism", "OpenRescue", "Civic Cloud"];
  return (
    <div className="mt-10">
      <div className="glass rounded-xl py-4 overflow-hidden">
        <div className="whitespace-nowrap animate-marquee flex items-center gap-12 px-6">
          {[...items, ...items].map((name, i) => (
            <span key={i} className="text-sm text-muted-foreground">Supported by {name}</span>
          ))}
        </div>
      </div>
    </div>
  );
}


