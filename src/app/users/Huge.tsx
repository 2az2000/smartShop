'use client';
import React from 'react';

export default function Huge() {
  console.log('Huge component');

  const hugeNumber = Array(10000000)
    .fill(1)
    .map((_, i) => i * 2);
  return <div>loaded hugeComponent {hugeNumber.length}</div>;
}
