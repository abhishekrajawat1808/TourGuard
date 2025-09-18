import './globals.css';
import type { Metadata } from 'next';
import Schema from '@/lib/schema';

export const metadata: Metadata = {
  title: 'TourGuard – Smart Tourist Safety',
  description: 'Geofence alerts, SOS, safe routes, digital ID.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {/* Put JSON-LD in body, not head */}
        <Schema />
      </body>
    </html>
  );
}
