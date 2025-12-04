'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { User, Mail, Calendar } from 'lucide-react';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-[80vh] bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">
            Welcome back, {session.user.name || session.user.email}!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Profile Card */}
          <div className="card">
            <div className="flex items-center mb-4">
              <User className="h-8 w-8 text-primary mr-3" />
              <h2 className="text-xl font-bold">Profile Information</h2>
            </div>
            <div className="space-y-3">
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">{session.user.email}</p>
                </div>
              </div>
              {session.user.name && (
                <div className="flex items-center">
                  <User className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">Name</p>
                    <p className="font-medium">{session.user.name}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Links Card */}
          <div className="card">
            <h2 className="text-xl font-bold mb-4">Quick Links</h2>
            <div className="space-y-3">
              <a
                href="/full-list"
                className="block p-3 bg-gray-50 hover:bg-gray-100 rounded-md transition-colors"
              >
                <p className="font-medium text-primary">Full Country List</p>
                <p className="text-sm text-gray-600">
                  View all jurisdictions ranked by financial secrecy
                </p>
              </a>
              <a
                href="/latest-updates"
                className="block p-3 bg-gray-50 hover:bg-gray-100 rounded-md transition-colors"
              >
                <p className="font-medium text-primary">Latest Updates</p>
                <p className="text-sm text-gray-600">
                  Stay informed about recent changes in financial secrecy
                </p>
              </a>
              <a
                href="/about"
                className="block p-3 bg-gray-50 hover:bg-gray-100 rounded-md transition-colors"
              >
                <p className="font-medium text-primary">About the Index</p>
                <p className="text-sm text-gray-600">
                  Learn about our methodology and research
                </p>
              </a>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 card bg-blue-50 border border-blue-200">
          <div className="flex items-start">
            <Calendar className="h-6 w-6 text-blue-600 mr-3 mt-1" />
            <div>
              <h3 className="font-bold text-blue-900 mb-2">
                Access Premium Features
              </h3>
              <p className="text-blue-800">
                As a registered user, you have access to all FSI data, country
                profiles, and can download reports. Explore the platform to
                discover insights into financial secrecy worldwide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
