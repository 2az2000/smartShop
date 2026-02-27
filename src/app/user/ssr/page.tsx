import React from 'react';

export const dynamic = 'force-dynamic';

export default function CsrPage() {
  const time = new Date().toLocaleDateString;
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <h1 className="text-2xl font-bold">SSR page</h1>
      <h2 className="text-lg font-bold">{time}</h2>
    </div>
  );
}
