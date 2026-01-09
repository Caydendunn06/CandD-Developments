import Link from 'next/link';
import { Code } from 'lucide-react';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-black">
      <header className="bg-black border-b border-gray/20">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <Code className="w-8 h-8 text-blue" />
              <span className="text-2xl font-bold text-white">C&D Developments</span>
            </Link>
            <Link href="/" className="text-white/60 hover:text-white transition-colors">
              Back to Home
            </Link>
          </div>
        </nav>
      </header>

      <div className="container mx-auto px-6 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold text-white mb-4">Terms of Service</h1>
        <p className="text-white/60 mb-8">Last Updated: January 2026</p>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
            <p className="text-white/70 leading-relaxed">
              By accessing C&D Developments, LLC website, you agree to be bound by these Terms of Service.
            </p>
          </section>
        </div>
      </div>

      <footer className="bg-black text-white/60 py-8 border-t border-gray/20 mt-16">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm">© {new Date().getFullYear()} C&D Developments, LLC. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
