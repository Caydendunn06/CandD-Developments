'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Code, LogOut, Mail, Phone, FileText, AlertCircle, CheckCircle, Clock, X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export const dynamic = 'force-dynamic';

interface Application {
  id: string;
  created_at: string;
  updated_at: string;
  company_name: string | null;
  contact_name: string;
  email: string;
  phone: string | null;
  project_type: string;
  project_title: string;
  project_description: string;
  budget_range: string | null;
  timeline: string | null;
  technical_requirements: string | null;
  target_audience: string | null;
  existing_systems: string | null;
  additional_notes: string | null;
  status: string;
  admin_notes: string | null;
}

export default function AdminDashboard() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [filteredApplications, setFilteredApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);
  const [error, setError] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [updating, setUpdating] = useState(false);
  const router = useRouter();

  const loadApplications = useCallback(async () => {
    try {
      const supabase = createClient();
      const { data, error: fetchError } = await supabase
        .from('project_applications')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      setApplications(data || []);
      setFilteredApplications(data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load applications');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const supabase = createClient();

    const checkInitialAuth = async () => {
      console.log('Dashboard: Checking initial auth...');
      const { data: { user }, error } = await supabase.auth.getUser();
      console.log('Dashboard: Auth check result:', {
        hasUser: !!user,
        userId: user?.id,
        error: error?.message
      });

      if (user) {
        console.log('Dashboard: User authenticated, loading applications...');
        setAuthChecked(true);
        loadApplications();
      } else {
        console.log('Dashboard: No user found, redirecting to login...');
        router.replace('/admin');
      }
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      console.log('Dashboard: Auth state changed:', { event, hasSession: !!session });
      if (event === 'SIGNED_OUT' || !session) {
        router.replace('/admin');
      }
    });

    checkInitialAuth();

    return () => {
      subscription.unsubscribe();
    };
  }, [router, loadApplications]);

  useEffect(() => {
    if (selectedStatus === 'all') {
      setFilteredApplications(applications);
    } else {
      setFilteredApplications(applications.filter(app => app.status === selectedStatus));
    }
  }, [selectedStatus, applications]);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/admin');
  };

  const updateApplication = async (id: string, updates: { status?: string; admin_notes?: string }) => {
    setUpdating(true);
    try {
      const supabase = createClient();
      const { error: updateError } = await supabase
        .from('project_applications')
        .update(updates)
        .eq('id', id);

      if (updateError) throw updateError;

      setApplications(apps =>
        apps.map(app => app.id === id ? { ...app, ...updates } : app)
      );

      if (selectedApp?.id === id) {
        setSelectedApp({ ...selectedApp, ...updates });
      }
    } catch (err: any) {
      alert('Failed to update application: ' + err.message);
    } finally {
      setUpdating(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, { bg: string; text: string; icon: any }> = {
      new: { bg: 'bg-blue-50', text: 'text-blue-700', icon: Clock },
      reviewing: { bg: 'bg-yellow-50', text: 'text-yellow-700', icon: FileText },
      contacted: { bg: 'bg-purple-50', text: 'text-purple-700', icon: Mail },
      quoted: { bg: 'bg-green-50', text: 'text-green-700', icon: CheckCircle },
      closed: { bg: 'bg-gray-100', text: 'text-gray-700', icon: X },
    };

    const style = styles[status] || styles.new;
    const Icon = style.icon;

    return (
      <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${style.bg} ${style.text}`}>
        <Icon className="w-4 h-4" />
        <span className="capitalize">{status}</span>
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const statuses = ['new', 'reviewing', 'contacted', 'quoted', 'closed'];
  const statusCounts = statuses.reduce((acc, status) => {
    acc[status] = applications.filter(app => app.status === status).length;
    return acc;
  }, {} as Record<string, number>);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Code className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-600">C&D Developments</p>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <button
            onClick={() => setSelectedStatus('all')}
            className={`p-4 rounded-xl border-2 transition-all ${
              selectedStatus === 'all'
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className="text-2xl font-bold text-gray-900">{applications.length}</div>
            <div className="text-sm text-gray-600">Total</div>
          </button>
          {statuses.map(status => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedStatus === status
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="text-2xl font-bold text-gray-900">{statusCounts[status] || 0}</div>
              <div className="text-sm text-gray-600 capitalize">{status}</div>
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Project</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Contact</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Type</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Status</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Submitted</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredApplications.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                      No applications found
                    </td>
                  </tr>
                ) : (
                  filteredApplications.map(app => (
                    <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{app.project_title}</div>
                        {app.company_name && (
                          <div className="text-sm text-gray-600">{app.company_name}</div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-gray-900">{app.contact_name}</div>
                        <div className="text-sm text-gray-600">{app.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-700 capitalize">{app.project_type}</span>
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(app.status)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {formatDate(app.created_at)}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => setSelectedApp(app)}
                          className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {selectedApp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Application Details</h2>
              <button
                onClick={() => setSelectedApp(null)}
                className="text-gray-500 hover:text-gray-700 p-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Name</label>
                  <p className="text-gray-900">{selectedApp.contact_name}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Company</label>
                  <p className="text-gray-900">{selectedApp.company_name || 'N/A'}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <a href={`mailto:${selectedApp.email}`} className="text-blue-600 hover:underline flex items-center space-x-1">
                    <Mail className="w-4 h-4" />
                    <span>{selectedApp.email}</span>
                  </a>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                  {selectedApp.phone ? (
                    <a href={`tel:${selectedApp.phone}`} className="text-blue-600 hover:underline flex items-center space-x-1">
                      <Phone className="w-4 h-4" />
                      <span>{selectedApp.phone}</span>
                    </a>
                  ) : (
                    <p className="text-gray-900">N/A</p>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Project Type</label>
                  <p className="text-gray-900 capitalize">{selectedApp.project_type}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Budget Range</label>
                  <p className="text-gray-900">{selectedApp.budget_range || 'N/A'}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Timeline</label>
                  <p className="text-gray-900">{selectedApp.timeline || 'N/A'}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Submitted</label>
                  <p className="text-gray-900">{formatDate(selectedApp.created_at)}</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Project Title</label>
                <p className="text-gray-900">{selectedApp.project_title}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Project Description</label>
                <p className="text-gray-900 whitespace-pre-wrap">{selectedApp.project_description}</p>
              </div>

              {selectedApp.technical_requirements && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Technical Requirements</label>
                  <p className="text-gray-900 whitespace-pre-wrap">{selectedApp.technical_requirements}</p>
                </div>
              )}

              {selectedApp.target_audience && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Target Audience</label>
                  <p className="text-gray-900 whitespace-pre-wrap">{selectedApp.target_audience}</p>
                </div>
              )}

              {selectedApp.existing_systems && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Existing Systems</label>
                  <p className="text-gray-900 whitespace-pre-wrap">{selectedApp.existing_systems}</p>
                </div>
              )}

              {selectedApp.additional_notes && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Additional Notes</label>
                  <p className="text-gray-900 whitespace-pre-wrap">{selectedApp.additional_notes}</p>
                </div>
              )}

              <div className="border-t border-gray-200 pt-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                  <select
                    value={selectedApp.status}
                    onChange={(e) => {
                      updateApplication(selectedApp.id, { status: e.target.value });
                    }}
                    disabled={updating}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {statuses.map(status => (
                      <option key={status} value={status} className="capitalize">
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Admin Notes (Internal)</label>
                  <textarea
                    value={selectedApp.admin_notes || ''}
                    onChange={(e) => {
                      setSelectedApp({ ...selectedApp, admin_notes: e.target.value });
                    }}
                    onBlur={(e) => {
                      if (e.target.value !== (applications.find(a => a.id === selectedApp.id)?.admin_notes || '')) {
                        updateApplication(selectedApp.id, { admin_notes: e.target.value });
                      }
                    }}
                    disabled={updating}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="Add internal notes about this application..."
                  />
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-8 py-4 flex justify-end">
              <button
                onClick={() => setSelectedApp(null)}
                className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
