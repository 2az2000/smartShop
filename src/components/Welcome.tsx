import { MonitorSmartphone } from 'lucide-react';
import React from 'react';
import { Button } from './ui';
import Link from 'next/link';

export default function Welcome() {
  return (
    <div className="py-16 bg-gray-50 w-full">
      <div className="flex flex-col justify-center items-center">
        <span className="text-gray-600 mb-2">Welcome to</span>
        <div className="flex items-center gap-3 mb-8">
          <MonitorSmartphone className="w-8 h-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">Digital Shop</h1>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <Link href="./products">Explore Products</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="./users">View Users</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
