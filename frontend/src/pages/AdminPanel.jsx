import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import { Users, BookOpen, Trophy, BarChart3, Settings, Shield, Eye, Edit, Trash2, TrendingUp, User } from 'lucide-react';

const AdminPanel = () => {
  const { isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading] = useState(false);

  const stats = {
    totalUsers: 156,
    totalCourses: 24,
    totalCertificates: 89,
    activeUsers: 142,
  };

  const users = [
    { id: '1', name: 'Dr. Sarah Johnson', email: 'sarah.johnson@dmshospital.com', role: 'DOCTOR', department: 'Cardiology', status: 'active', lastLogin: '2024-01-20' },
    { id: '2', name: 'Nurse Michael Chen', email: 'michael.chen@dmshospital.com', role: 'NURSE', department: 'Emergency', status: 'active', lastLogin: '2024-01-19' },
  ];

  const courses = [
    { id: '1', title: 'Infection Control Training', category: 'Infection Control', enrolledUsers: 45, completionRate: 92, status: 'active' },
    { id: '2', title: 'Patient Safety Course', category: 'Patient Safety', enrolledUsers: 38, completionRate: 88, status: 'active' },
  ];

  if (!isAdmin()) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-4">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-10 text-center">
          <div className="mx-auto mb-4 w-20 h-20 rounded-2xl bg-red-50 flex items-center justify-center">
            <Shield className="w-10 h-10 text-red-500" />
          </div>
          <h2 className="text-3xl font-bold text-red-600 mb-2">Access Denied</h2>
          <p className="text-gray-600">You don't have permission to access the admin panel.</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
    { id: 'users', name: 'Users', icon: Users },
    { id: 'courses', name: 'Courses', icon: BookOpen },
    { id: 'certificates', name: 'Certificates', icon: Trophy },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-medical-500 to-medical-600 flex items-center justify-center mr-3 shadow-medical">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
            <p className="text-gray-600">Manage users, courses, and system settings</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 mb-6">
        <div className="flex overflow-x-auto">
          {tabs.map(({ id, name, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`px-5 py-3 inline-flex items-center gap-2 text-sm whitespace-nowrap border-b-2 transition-colors ${
                activeTab === id
                  ? 'border-medical-500 text-medical-700 bg-medical-50'
                  : 'border-transparent text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-4 h-4" /> {name}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex justify-center py-16">
          <LoadingSpinner size="large" />
        </div>
      ) : (
        <div>
          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Admin Dashboard</h2>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="rounded-xl p-5 text-white shadow-medical" style={{background:'linear-gradient(135deg,#2196f3 0%,#1976d2 100%)'}}>
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 rounded-lg p-2"><Users className="w-5 h-5"/></div>
                    <div>
                      <div className="text-3xl font-bold">{stats.totalUsers}</div>
                      <div className="opacity-90 text-sm">Total Users</div>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl p-5 text-white shadow-medical" style={{background:'linear-gradient(135deg,#4caf50 0%,#2e7d32 100%)'}}>
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 rounded-lg p-2"><BookOpen className="w-5 h-5"/></div>
                    <div>
                      <div className="text-3xl font-bold">{stats.totalCourses}</div>
                      <div className="opacity-90 text-sm">Total Courses</div>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl p-5 text-white shadow-medical" style={{background:'linear-gradient(135deg,#ff9800 0%,#f57c00 100%)'}}>
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 rounded-lg p-2"><Trophy className="w-5 h-5"/></div>
                    <div>
                      <div className="text-3xl font-bold">{stats.totalCertificates}</div>
                      <div className="opacity-90 text-sm">Certificates Issued</div>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl p-5 text-white shadow-medical" style={{background:'linear-gradient(135deg,#9c27b0 0%,#7b1fa2 100%)'}}>
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 rounded-lg p-2"><TrendingUp className="w-5 h-5"/></div>
                    <div>
                      <div className="text-3xl font-bold">{stats.activeUsers}</div>
                      <div className="opacity-90 text-sm">Active Users</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  <div className="flex items-center p-3 rounded-lg bg-gray-50 border border-gray-200">
                    <span className="w-2 h-2 rounded-full bg-green-500 mr-3" />
                    <span className="text-gray-700 flex-1">Dr. Sarah Johnson completed "Infection Control Training"</span>
                    <span className="text-gray-500 text-sm">2 hours ago</span>
                  </div>
                  <div className="flex items-center p-3 rounded-lg bg-gray-50 border border-gray-200">
                    <span className="w-2 h-2 rounded-full bg-blue-500 mr-3" />
                    <span className="text-gray-700 flex-1">New user registered: Nurse Michael Chen</span>
                    <span className="text-gray-500 text-sm">4 hours ago</span>
                  </div>
                  <div className="flex items-center p-3 rounded-lg bg-gray-50 border border-gray-200">
                    <span className="w-2 h-2 rounded-full bg-yellow-500 mr-3" />
                    <span className="text-gray-700 flex-1">Certificate issued for "Patient Safety Course"</span>
                    <span className="text-gray-500 text-sm">6 hours ago</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Users */}
          {activeTab === 'users' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">User Management</h2>
                <button className="medical-button">Add User</button>
              </div>
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Login</th>
                      <th className="px-6 py-3" />
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-medical-100 flex items-center justify-center">
                              <User className="w-5 h-5 text-medical-700" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">{u.name}</div>
                              <div className="text-sm text-gray-500">{u.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          <span className="medical-badge bg-medical-100 text-medical-700">{u.role}</span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">{u.department}</td>
                        <td className="px-6 py-4">
                          <span className={`medical-badge text-xs ${u.status === 'active' ? 'medical-badge-success' : 'medical-badge-danger'}`}>{u.status}</span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">{u.lastLogin}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50"><Eye className="w-4 h-4 text-gray-700" /></button>
                            <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50"><Edit className="w-4 h-4 text-gray-700" /></button>
                            <button className="p-2 rounded-lg border border-red-200 hover:bg-red-50"><Trash2 className="w-4 h-4 text-red-600" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Courses */}
          {activeTab === 'courses' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Course Management</h2>
                <button className="medical-button">Add Course</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {courses.map((c) => (
                  <div key={c.id} className="bg-white rounded-xl shadow-lg border border-gray-200 p-5">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-semibold text-gray-900">{c.title}</h3>
                      <span className={`medical-badge text-xs ${c.status === 'active' ? 'medical-badge-success' : 'medical-badge-danger'}`}>{c.status}</span>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1 mb-4">
                      <div><strong>Category:</strong> {c.category}</div>
                      <div><strong>Enrolled:</strong> {c.enrolledUsers} users</div>
                      <div><strong>Completion Rate:</strong> {c.completionRate}%</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="flex-1 medical-button-secondary">View</button>
                      <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50"><Edit className="w-4 h-4 text-gray-700" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certificates */}
          {activeTab === 'certificates' && (
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-10 text-center">
              <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-3" />
              <h3 className="text-xl font-semibold text-gray-900 mb-1">Certificates Management</h3>
              <p className="text-gray-600">Coming soon...</p>
            </div>
          )}

          {/* Settings */}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-10 text-center">
              <Settings className="w-16 h-16 text-gray-300 mx-auto mb-3" />
              <h3 className="text-xl font-semibold text-gray-900 mb-1">System Settings</h3>
              <p className="text-gray-600">Coming soon...</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
