'use client';

import React from 'react';
import { Button } from '@/components/ui';
import Link from 'next/link';
import { Home, Search, Ghost } from 'lucide-react';

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="relative mb-8">
        <div className="absolute inset-0 blur-3xl opacity-20 bg-primary rounded-full animate-pulse" />
        <div className="relative flex flex-col items-center">
          <Ghost className="w-20 h-20 text-primary/40 mb-4 animate-bounce" />
          <h1 className="text-9xl font-extrabold tracking-tighter text-primary animate-in fade-in zoom-in duration-500">
            404
          </h1>
        </div>
      </div>

      <div className="space-y-3 mb-10 animate-in slide-in-from-bottom-4 duration-700 delay-150">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Oops! Page not found
        </h2>
        <p className="text-muted-foreground max-w-[500px] text-lg mx-auto">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 animate-in slide-in-from-bottom-8 duration-1000 delay-300">
        <Button asChild size="lg" className="gap-2 h-12 px-8">
          <Link href="/">
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
        </Button>
        <Button variant="outline" size="lg" asChild className="gap-2 h-12 px-8">
          <Link href="/products">
            <Search className="w-4 h-4" />
            Browse Products
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default NotFound;
