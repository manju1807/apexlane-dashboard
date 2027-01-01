'use client';

import React from 'react';

// These pages show local times and dates relative to today, which prerendered HTML cannot know.
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMounted, setIsMounted] = React.useState(false);
  React.useEffect(() => setIsMounted(true), []);

  return isMounted ? children : null;
}
