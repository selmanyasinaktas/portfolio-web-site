import React from 'react';

export default function GlassCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md shadow-lg rounded-lg p-6">
      {children}
    </div>
  );
}
