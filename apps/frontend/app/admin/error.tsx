'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <AlertCircle className="mx-auto h-12 w-12 text-destructive" />
        <h1 className="mt-4 text-xl font-bold">Admin error</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {error.message || 'An error occurred in the admin panel.'}
        </p>
        <Button variant="outline" className="mt-6" onClick={reset}>
          Try again
        </Button>
      </div>
    </div>
  );
}
