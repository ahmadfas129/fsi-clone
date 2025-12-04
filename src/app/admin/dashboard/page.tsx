'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Shield, Users, Database, FileText, TrendingUp, 
  Settings, LogOut, BarChart3, Globe, DollarSign 
} from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check if user is admin
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin-login');
    } else {
      setIsAdmin(true);
      setLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    router.push('/admin-login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  const stats = [
    {
      label: 'Total Countries',
      value: '15',
      icon: Globe,
      color: 'bg-blue-500',
      change: '+2'
    },
    {
      label: 'Registered Users',
      value: '1,247',
      icon: Users,
      color: 'bg-green-500',
      change: '+15%'
    },
    {
      label: 'Data Updates',
      value: '32',
      icon: Database,
      color: 'bg-purple-500',
      change: 'This month'
    },
    {
      label: 'Revenue',
      value: '$12,450',
      icon: DollarSign,
      color: 'bg-yellow-500',
      change: '+8%'
    }
  ];

  const recentActivities = [
    { action: 'New user registration', user: 'john@example.com', time: '2 minutes ago' },
    { action: 'Country data updated', user: 'Admin', time: '1 hour ago' },
    { action: 'Premium subscription', user: 'sarah@company.com', time: '3 hours ago' },
    { action: 'Data export request', user: 'researcher@uni.edu', time: '5 hours ago' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Header */}
      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Shield className="h-8 w-8 mr-3" />
              <h1 className="text-2xl font-bold">FSI Admin Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm">admin@finscrecyinx.com</span>
              <button
                onClick={handleLogout}
                className="flex items-center bg-white text-gray-900 px-4 py-2 rounded-md hover:bg-gray-100 transition-colors"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.color} rounded-full p-3`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-xs text-green-600 font-semibold">
                    {stat.change}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Link
                href="/admin/countries"
                className="flex items-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border-2 border-blue-200"
              >
                <Globe className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <p className="font-semibold text-gray-900">Manage Countries</p>
                  <p className="text-sm text-gray-600">Edit rankings & data</p>
                </div>
              </Link>

              <Link
                href="/admin/users"
                className="flex items-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors border-2 border-green-200"
              >
                <Users className="h-8 w-8 text-green-600 mr-3" />
                <div>
                  <p className="font-semibold text-gray-900">User Management</p>
                  <p className="text-sm text-gray-600">View all users</p>
                </div>
              </Link>

              <Link
                href="/admin/content"
                className="flex items-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors border-2 border-purple-200"
              >
                <FileText className="h-8 w-8 text-purple-600 mr-3" />
                <div>
                  <p className="font-semibold text-gray-900">Content Editor</p>
                  <p className="text-sm text-gray-600">News & updates</p>
                </div>
              </Link>

              <Link
                href="/admin/analytics"
                className="flex items-center p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors border-2 border-yellow-200"
              >
                <BarChart3 className="h-8 w-8 text-yellow-600 mr-3" />
                <div>
                  <p className="font-semibold text-gray-900">Analytics</p>
                  <p className="text-sm text-gray-600">View statistics</p>
                </div>
              </Link>

              <Link
                href="/admin/subscriptions"
                className="flex items-center p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors border-2 border-orange-200"
              >
                <DollarSign className="h-8 w-8 text-orange-600 mr-3" />
                <div>
                  <p className="font-semibold text-gray-900">Subscriptions</p>
                  <p className="text-sm text-gray-600">Manage payments</p>
                </div>
              </Link>

              <Link
                href="/admin/settings"
                className="flex items-center p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border-2 border-gray-200"
              >
                <Settings className="h-8 w-8 text-gray-600 mr-3" />
                <div>
                  <p className="font-semibold text-gray-900">Settings</p>
                  <p className="text-sm text-gray-600">System config</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
                  <p className="font-semibold text-gray-900 text-sm">
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-600">{activity.user}</p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">System Status</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <span className="text-gray-700 font-medium">Database</span>
              <span className="flex items-center text-green-600 font-semibold">
                <span className="h-2 w-2 bg-green-600 rounded-full mr-2"></span>
                Online
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <span className="text-gray-700 font-medium">API</span>
              <span className="flex items-center text-green-600 font-semibold">
                <span className="h-2 w-2 bg-green-600 rounded-full mr-2"></span>
                Operational
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <span className="text-gray-700 font-medium">Payment Gateway</span>
              <span className="flex items-center text-green-600 font-semibold">
                <span className="h-2 w-2 bg-green-600 rounded-full mr-2"></span>
                Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
