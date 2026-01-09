'use client';

import { useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

export default function GlobalError({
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
    <html lang="en">
      <body className="font-sans bg-black text-white">
        <div className="min-h-screen flex items-center justify-center px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-red-500/10 rounded-full mb-6">
                <AlertCircle className="w-10 h-10 text-red-500" />
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">Application Error</h1>
              <p className="text-lg text-white/70 mb-8">
                A critical error has occurred. Please refresh the page to continue.
              </p>
            </div>

            <button
              onClick={reset}
              className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-blue text-white rounded-lg hover:opacity-90 transition-all font-medium"
            >
              <span>Refresh Page</span>
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
