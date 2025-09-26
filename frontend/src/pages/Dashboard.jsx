import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { courseAPI } from '../services/api';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import { GraduationCap, CheckCircle2, Award, Clock } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalCourses: 0,
    completedCourses: 0,
    certificates: 0,
    inProgress: 0,
  });
  const [recentCourses, setRecentCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [coursesResponse] = await Promise.all([
        courseAPI.getAllCourses(),
        // Add more API calls here for user-specific data
      ]);

      setRecentCourses(coursesResponse.data.slice(0, 4));
      
      // Mock stats for now - replace with actual API calls
      setStats({
        totalCourses: coursesResponse.data.length,
        completedCourses: 3, // Mock data
        certificates: 2, // Mock data
        inProgress: 1, // Mock data
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner size="large" className="min-h-96" />;
  }

  const statCards = [
    {
      title: 'Total Courses',
      value: stats.totalCourses,
      change: '+12% from last month',
      icon: GraduationCap,
      iconColor: 'text-blue-600',
    },
    {
      title: 'Completed',
      value: stats.completedCourses,
      change: '+8% from last month',
      icon: CheckCircle2,
      iconColor: 'text-emerald-500',
    },
    {
      title: 'Certificates',
      value: stats.certificates,
      change: '+3 from last month',
      icon: Award,
      iconColor: 'text-amber-500',
    },
    {
      title: 'In Progress',
      value: stats.inProgress,
      change: '',
      icon: Clock,
      iconColor: 'text-amber-500',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900">
          Welcome back, {user?.firstName || 'User'}!
        </h1>
        <p className="mt-2 text-lg text-gray-600">
          Ready to continue your medical education journey?
        </p>
      </div>

      {/* 4-column stats grid (responsive: 1/2/4) with 24px spacing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map(({ title, value, change, icon: Icon, iconColor }, index) => (
          <div key={index} className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
                <div className="text-3xl font-bold text-gray-900">{value}</div>
                {change && (
                  <div className="mt-2 text-sm text-emerald-600">{change}</div>
                )}
              </div>
              <div className={`rounded-lg p-2 bg-gray-50 ${iconColor}`}>
                <Icon className={`w-6 h-6 ${iconColor}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Courses */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Courses</h2>
            <span className="text-2xl">📖</span>
          </div>
          <div className="space-y-4">
            {recentCourses.map((course) => (
              <div key={course.id} className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-xl">📚</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{course.title}</h3>
                  <p className="text-sm text-gray-500">{course.category?.name}</p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    In Progress
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Upcoming Deadlines</h2>
            <span className="text-2xl">📅</span>
          </div>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 rounded-lg bg-yellow-50 border border-yellow-200">
              <span className="text-2xl">⚠️</span>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Infection Control Training</p>
                <p className="text-sm text-gray-600">Due in 3 days</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 rounded-lg bg-green-50 border border-green-200">
              <span className="text-2xl">✅</span>
              <div className="flex-1">
                <p className="font-medium text-gray-900">CPR Certification</p>
                <p className="text-sm text-gray-600">Due in 1 week</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 rounded-lg bg-blue-50 border border-blue-200">
              <span className="text-2xl">📋</span>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Medical Ethics Review</p>
                <p className="text-sm text-gray-600">Due in 2 weeks</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 group">
            <span className="text-2xl group-hover:scale-110 transition-transform duration-200">📚</span>
            <div className="text-left">
              <p className="font-medium text-gray-900">Browse Courses</p>
              <p className="text-sm text-gray-500">Explore available training</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all duration-200 group">
            <span className="text-2xl group-hover:scale-110 transition-transform duration-200">🏆</span>
            <div className="text-left">
              <p className="font-medium text-gray-900">View Certificates</p>
              <p className="text-sm text-gray-500">Download your certificates</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200 group">
            <span className="text-2xl group-hover:scale-110 transition-transform duration-200">📊</span>
            <div className="text-left">
              <p className="font-medium text-gray-900">View Progress</p>
              <p className="text-sm text-gray-500">Track your learning</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;