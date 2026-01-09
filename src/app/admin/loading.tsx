import { Lock } from 'lucide-react';

export default function AdminLoading() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          <Lock className="w-12 h-12 text-blue mx-auto mb-4 animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 border-4 border-blue/20 border-t-blue rounded-full animate-spin"></div>
          </div>
        </div>
        <p className="text-white/70 mt-8">Loading admin...</p>
      </div>
    </div>
  );
}
