'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Code, Lock, AlertCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    console.log('Starting login process...');

    const timeoutId = setTimeout(() => {
      setError('Login request timed out. Please check your connection and try again.');
      setIsLoading(false);
    }, 15000);

    try {
      const supabase = createClient();
      console.log('Attempting sign in...');

      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      clearTimeout(timeoutId);

      console.log('Sign in response:', {
        hasSession: !!data?.session,
        hasUser: !!data?.user,
        error: signInError?.message
      });

      if (signInError) {
        console.error('Sign in error:', signInError);
        if (signInError.message.includes('Email not confirmed')) {
          setError('Please check your email to confirm your account, or contact support.');
        } else if (signInError.message.includes('Invalid login credentials')) {
          setError('Invalid email or password. If you haven\'t created an account yet, visit the setup page.');
        } else {
          setError(signInError.message);
        }
        setIsLoading(false);
      } else if (data?.session && data?.user) {
        console.log('Login successful!', {
          userId: data.user.id,
          accessToken: data.session.access_token ? 'present' : 'missing'
        });

        window.location.href = '/admin/dashboard';
      } else {
        console.error('No session or user created after sign in');
        setError('Login succeeded but session was incomplete. Please try again.');
        setIsLoading(false);
      }
    } catch (err: any) {
      clearTimeout(timeoutId);
      console.error('Login exception:', err);
      setError(err.message || 'An unexpected error occurred');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Code className="w-10 h-10 text-blue" />
            <span className="text-3xl font-bold text-white">C&D Developments</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Admin Portal</h1>
          <p className="text-white/60">Sign in to access the dashboard</p>
        </div>

        <div className="bg-white rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-black mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray/30 rounded-lg focus:ring-2 focus:ring-blue focus:border-transparent transition-all text-black"
                placeholder="admin@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-black mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray/30 rounded-lg focus:ring-2 focus:ring-blue focus:border-transparent transition-all text-black"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <span>Signing in...</span>
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center space-y-2">
            <div>
              <a href="/admin/setup" className="text-sm text-blue hover:opacity-80 transition-opacity">
                Need to create an admin account?
              </a>
            </div>
            <div>
              <a href="/" className="text-sm text-gray-600 hover:text-gray-800 transition-opacity">
                Back to Home
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
