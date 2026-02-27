'use client';
import React from 'react';
import dynamic from 'next/dynamic';
const HugeComponent = dynamic(() => import('./Huge'), {
  loading: () => <p>Loading hige caculate</p>,
});
// import HugeComponent from './Huge'

export default function UserPage() {
  console.log('user Page');

  return (
    <div>
      <h1>UserPage</h1>
      <HugeComponent />
    </div>
  );
}
