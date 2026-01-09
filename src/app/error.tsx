'use client';

import { useEffect } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function Error({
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
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-500/10 rounded-full mb-6">
            <AlertCircle className="w-10 h-10 text-red-500" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Something went wrong</h1>
          <p className="text-lg text-white/70 mb-8">
            We're sorry, but something unexpected happened. Please try again.
          </p>
        </div>

        <button
          onClick={reset}
          className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-blue text-white rounded-lg hover:opacity-90 transition-all font-medium"
        >
          <RefreshCw className="w-5 h-5" />
          <span>Try Again</span>
        </button>
      </div>
    </div>
  );
}
