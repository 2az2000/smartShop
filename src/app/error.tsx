'use client';

import React from 'react';
import { Button } from '@/components/ui';
import { useRouter } from 'next/navigation';
import { AlertCircle, RefreshCcw, Home } from 'lucide-react';

function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="bg-destructive/10 p-6 rounded-full mb-6">
        <AlertCircle className="w-16 h-16 text-destructive" />
      </div>
      <h1 className="text-3xl font-bold tracking-tight mb-2">
        Something went wrong!
      </h1>
      <p className="text-muted-foreground max-w-md mb-8">
        {error.message ||
          'An unexpected error occurred. Please try again or contact support if the problem persists.'}
      </p>
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <Button
          variant="default"
          size="lg"
          onClick={() => reset()}
          className="min-w-[140px] flex items-center gap-2"
        >
          <RefreshCcw className="w-4 h-4" />
          Try again
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={() => router.push('/')}
          className="min-w-[140px] flex items-center gap-2"
        >
          <Home className="w-4 h-4" />
          Go to Home
        </Button>
      </div>
    </div>
  );
}

export default ErrorPage;
