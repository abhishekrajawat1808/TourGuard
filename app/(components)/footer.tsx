export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="container py-10 text-sm text-muted-foreground grid md:grid-cols-3 gap-6">
        <div>
          <div className="font-bold text-foreground">TourGuard</div>
          <p className="mt-2 max-w-xs">Safety that travels with you.</p>
        </div>
        <nav className="flex gap-6">
          <div className="space-y-1">
            <a href="#features" className="block hover:underline">Features</a>
            <a href="#simulation" className="block hover:underline">Simulation</a>
            <a href="#dashboard" className="block hover:underline">Dashboard</a>
          </div>
          <div className="space-y-1">
            <a href="#pilot" className="block hover:underline">Pilot</a>
            <a href="#faq" className="block hover:underline">FAQ</a>
            <a href="#contact" className="block hover:underline">Contact</a>
          </div>
        </nav>
        <div className="md:text-right">
          <a className="hover:underline" href="#">Privacy</a> · <a className="hover:underline" href="#">Terms</a>
          <div className="mt-2">© {new Date().getFullYear()} TourGuard</div>
        </div>
      </div>
    </footer>
  );
}


