'use client';
import React from 'react';

export default function Page() {
  const time = new Date().toLocaleDateString;
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <h1 className="text-2xl font-bold">CSR page</h1>
      <h2 className="text-lg font-bold">{time}</h2>
    </div>
  );
}
