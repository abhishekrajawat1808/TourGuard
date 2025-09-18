'use client';
import React from 'react';

type Json = Record<string, any>;

const defaultSite: Json = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'TourGuard',
  url: 'https://example.com'
};

export default function Schema({
  jsonLd = defaultSite,
  product,
}: {
  jsonLd?: Json;
  product?: Json;
}) {
  const data = [jsonLd, product].filter(Boolean);
  return (
    <script
      id="schema"
      type="application/ld+json"
      // prevents mismatch warnings for inline JSON
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
