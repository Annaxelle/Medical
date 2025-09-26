import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'STUDENT',
    department: '',
    employeeId: '',
    phoneNumber: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
    }

    if (formData.role === 'EMPLOYEE' && !formData.employeeId.trim()) {
      newErrors.employeeId = 'Employee ID is required for employees';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      await register(formData);
      toast.success('Registration successful! Please log in.');
      navigate('/login');
    } catch (error) {
      toast.error(error.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 via-purple-500/10 to-cyan-500/20"></div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-pink-500/30 to-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-blue-500/25 to-cyan-500/25 rounded-full blur-3xl animate-bounce"></div>
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-full blur-2xl animate-pulse"></div>

      <div className="relative flex min-h-screen">
        {/* Left Branding Panel */}
        <div className="hidden lg:flex lg:w-1/2 relative">
          <div className="relative flex items-center justify-center w-full p-12 text-white">
            <div className="max-w-lg">
              {/* Logo Section */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-r from-pink-500 to-purple-600 shadow-2xl mb-6 transform hover:scale-110 transition-transform duration-300">
                  <span className="text-4xl animate-pulse">🏥</span>
                </div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-300 bg-clip-text text-transparent mb-2">
                  DMS Hospital
                </h1>
                <div className="h-1 w-32 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mx-auto mb-4"></div>
                <p className="text-xl text-gray-200 font-light">Medical Learning Management System</p>
              </div>

              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Transform Your Medical Career
                </h2>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Join thousands of healthcare professionals advancing their skills through our cutting-edge learning platform
                </p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="group">
                  <div className="rounded-2xl bg-gradient-to-r from-pink-500/20 to-purple-500/20 backdrop-blur-xl p-6 border border-white/20 shadow-xl transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
                    <div className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">10k+</div>
                    <div className="h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full my-2"></div>
                    <p className="text-sm text-gray-300">Medical Professionals</p>
                  </div>
                </div>
                <div className="group">
                  <div className="rounded-2xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-xl p-6 border border-white/20 shadow-xl transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
                    <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">120+</div>
                    <div className="h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full my-2"></div>
                    <p className="text-sm text-gray-300">Expert-Led Courses</p>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4">
                <div className="flex items-center bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl p-4 backdrop-blur-sm border border-green-500/20">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mr-4 shadow-lg">
                    <span className="text-white text-xl">✓</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold">Evidence-Based Learning</p>
                    <p className="text-gray-300 text-sm">Latest medical research & protocols</p>
                  </div>
                </div>

                <div className="flex items-center bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl p-4 backdrop-blur-sm border border-purple-500/20">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mr-4 shadow-lg">
                    <span className="text-white text-xl">📚</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold">Interactive Case Studies</p>
                    <p className="text-gray-300 text-sm">Real-world medical scenarios</p>
                  </div>
                </div>

                <div className="flex items-center bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-xl p-4 backdrop-blur-sm border border-blue-500/20">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center mr-4 shadow-lg">
                    <span className="text-white text-xl">🏆</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold">CE Credits</p>
                    <p className="text-gray-300 text-sm">Accredited continuing education</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex-1 flex items-center justify-center p-6 lg:p-8">
          <div className="w-full max-w-2xl">
            {/* Mobile Header */}
            <div className="lg:hidden text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-r from-pink-500 to-purple-600 mb-4 shadow-2xl">
                <span className="text-3xl">🏥</span>
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                DMS Hospital Medical LMS
              </h1>
            </div>

            {/* Form Card */}
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 lg:p-10 relative overflow-hidden">
              {/* Card Background Pattern */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-purple-100 to-transparent rounded-full -mr-32 -mt-32"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-blue-100 to-transparent rounded-full -ml-32 -mb-32"></div>

              <div className="relative">
                {/* Header */}
                <div className="text-center mb-10">
                  <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-3">
                    Join Our Community
                  </h2>
                  <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mx-auto mb-4"></div>
                  <p className="text-gray-600 text-lg">Create your account to start your medical journey</p>
                </div>

                <form className="space-y-8" onSubmit={handleSubmit}>
                  {/* Personal Information Section */}
                  <div className="relative">
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center shadow-lg">
                        <span className="text-white text-xl">👤</span>
                      </div>
                      <div className="ml-4">
                        <h3 className="text-xl font-bold text-gray-800">Personal Information</h3>
                        <div className="h-1 w-32 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full mt-1"></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="firstName" className="block text-sm font-bold text-gray-700">
                          First Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={handleChange}
                          className={`w-full px-6 py-4 rounded-2xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-pink-500/20 focus:scale-105 ${errors.firstName
                            ? 'border-red-500 bg-red-50 focus:border-red-500'
                            : 'border-gray-200 focus:border-pink-500 hover:border-pink-300 bg-gradient-to-r from-white to-pink-50'
                            }`}
                          placeholder="Enter your first name"
                        />
                        {errors.firstName && (
                          <p className="text-sm text-red-600 flex items-center font-medium">
                            <span className="mr-2">⚠️</span>
                            {errors.firstName}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="lastName" className="block text-sm font-bold text-gray-700">
                          Last Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={handleChange}
                          className={`w-full px-6 py-4 rounded-2xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-pink-500/20 focus:scale-105 ${errors.lastName
                            ? 'border-red-500 bg-red-50 focus:border-red-500'
                            : 'border-gray-200 focus:border-pink-500 hover:border-pink-300 bg-gradient-to-r from-white to-pink-50'
                            }`}
                          placeholder="Enter your last name"
                        />
                        {errors.lastName && (
                          <p className="text-sm text-red-600 flex items-center font-medium">
                            <span className="mr-2">⚠️</span>
                            {errors.lastName}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Contact Information Section */}
                  <div className="relative">
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center shadow-lg">
                        <span className="text-white text-xl">📧</span>
                      </div>
                      <div className="ml-4">
                        <h3 className="text-xl font-bold text-gray-800">Contact Information</h3>
                        <div className="h-1 w-32 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mt-1"></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="email" className="block text-sm font-bold text-gray-700">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full px-6 py-4 rounded-2xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-green-500/20 focus:scale-105 ${errors.email
                            ? 'border-red-500 bg-red-50 focus:border-red-500'
                            : 'border-gray-200 focus:border-green-500 hover:border-green-300 bg-gradient-to-r from-white to-green-50'
                            }`}
                          placeholder="Enter your email"
                        />
                        {errors.email && (
                          <p className="text-sm text-red-600 flex items-center font-medium">
                            <span className="mr-2">⚠️</span>
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="phoneNumber" className="block text-sm font-bold text-gray-700">
                          Phone Number
                        </label>
                        <input
                          id="phoneNumber"
                          name="phoneNumber"
                          type="tel"
                          value={formData.phoneNumber}
                          onChange={handleChange}
                          className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-green-500/20 focus:border-green-500 hover:border-green-300 focus:scale-105 bg-gradient-to-r from-white to-green-50"
                          placeholder="Enter your phone number"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Security Section */}
                  <div className="relative">
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-violet-500 flex items-center justify-center shadow-lg">
                        <span className="text-white text-xl">🔒</span>
                      </div>
                      <div className="ml-4">
                        <h3 className="text-xl font-bold text-gray-800">Security</h3>
                        <div className="h-1 w-32 bg-gradient-to-r from-purple-500 to-violet-500 rounded-full mt-1"></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="password" className="block text-sm font-bold text-gray-700">
                          Password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            id="password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            required
                            value={formData.password}
                            onChange={handleChange}
                            className={`w-full px-6 py-4 pr-16 rounded-2xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:scale-105 ${errors.password
                              ? 'border-red-500 bg-red-50 focus:border-red-500'
                              : 'border-gray-200 focus:border-purple-500 hover:border-purple-300 bg-gradient-to-r from-white to-purple-50'
                              }`}
                            placeholder="Create a password"
                          />
                          <button
                            type="button"
                            className="absolute inset-y-0 right-0 pr-6 flex items-center"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-violet-500 flex items-center justify-center hover:scale-110 transition-transform">
                              <span className="text-white text-lg">
                                {showPassword ? '🙈' : '👁️'}
                              </span>
                            </div>
                          </button>
                        </div>
                        {errors.password && (
                          <p className="text-sm text-red-600 flex items-center font-medium">
                            <span className="mr-2">⚠️</span>
                            {errors.password}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="confirmPassword" className="block text-sm font-bold text-gray-700">
                          Confirm Password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type={showConfirmPassword ? 'text' : 'password'}
                            required
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className={`w-full px-6 py-4 pr-16 rounded-2xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:scale-105 ${errors.confirmPassword
                              ? 'border-red-500 bg-red-50 focus:border-red-500'
                              : 'border-gray-200 focus:border-purple-500 hover:border-purple-300 bg-gradient-to-r from-white to-purple-50'
                              }`}
                            placeholder="Confirm your password"
                          />
                          <button
                            type="button"
                            className="absolute inset-y-0 right-0 pr-6 flex items-center"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          >
                            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-violet-500 flex items-center justify-center hover:scale-110 transition-transform">
                              <span className="text-white text-lg">
                                {showConfirmPassword ? '🙈' : '👁️'}
                              </span>
                            </div>
                          </button>
                        </div>
                        {errors.confirmPassword && (
                          <p className="text-sm text-red-600 flex items-center font-medium">
                            <span className="mr-2">⚠️</span>
                            {errors.confirmPassword}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Professional Information Section */}
                  <div className="relative">
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                        <span className="text-white text-xl">🏥</span>
                      </div>
                      <div className="ml-4">
                        <h3 className="text-xl font-bold text-gray-800">Professional Information</h3>
                        <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mt-1"></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="role" className="block text-sm font-bold text-gray-700">
                          Role <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id="role"
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 hover:border-blue-300 focus:scale-105 bg-gradient-to-r from-white to-blue-50 appearance-none"
                          >
                            <option value="STUDENT">🎓 Medical Student</option>
                            <option value="NURSE">👩‍⚕️ Nurse</option>
                            <option value="DOCTOR">👨‍⚕️ Doctor</option>
                            <option value="EMPLOYEE">👔 Hospital Employee</option>
                          </select>
                          <div className="absolute inset-y-0 right-0 pr-6 flex items-center pointer-events-none">
                            <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="department" className="block text-sm font-bold text-gray-700">
                          Department <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="department"
                          name="department"
                          type="text"
                          required
                          value={formData.department}
                          onChange={handleChange}
                          className={`w-full px-6 py-4 rounded-2xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:scale-105 ${errors.department
                            ? 'border-red-500 bg-red-50 focus:border-red-500'
                            : 'border-gray-200 focus:border-blue-500 hover:border-blue-300 bg-gradient-to-r from-white to-blue-50'
                            }`}
                          placeholder="e.g., Emergency, Cardiology, Surgery"
                        />
                        {errors.department && (
                          <p className="text-sm text-red-600 flex items-center font-medium">
                            <span className="mr-2">⚠️</span>
                            {errors.department}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Employee ID (conditional) */}
                  {formData.role === 'EMPLOYEE' && (
                    <div className="space-y-2">
                      <label htmlFor="employeeId" className="block text-sm font-bold text-gray-700">
                        Employee ID <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="employeeId"
                        name="employeeId"
                        type="text"
                        value={formData.employeeId}
                        onChange={handleChange}
                        className={`w-full px-6 py-4 rounded-2xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-orange-500/20 focus:scale-105 ${errors.employeeId
                          ? 'border-red-500 bg-red-50 focus:border-red-500'
                          : 'border-gray-200 focus:border-orange-500 hover:border-orange-300 bg-gradient-to-r from-white to-orange-50'
                          }`}
                        placeholder="Enter your employee ID"
                      />
                      {errors.employeeId && (
                        <p className="text-sm text-red-600 flex items-center font-medium">
                          <span className="mr-2">⚠️</span>
                          {errors.employeeId}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-6">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex justify-center items-center py-5 px-8 rounded-2xl text-white font-bold text-lg bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 focus:outline-none focus:ring-4 focus:ring-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed transform transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-3xl relative overflow-hidden group"
                    >
                      {/* Button shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 group-hover:translate-x-full transition-transform duration-1000"></div>

                      {loading ? (
                        <div className="flex items-center relative z-10">
                          <div className="animate-spin rounded-full h-8 w-8 border-3 border-white border-t-transparent mr-4"></div>
                          Creating Your Medical Account...
                        </div>
                      ) : (
                        <div className="flex items-center relative z-10">
                          <span className="text-2xl mr-3">🚀</span>
                          Create My Account
                          <span className="text-2xl ml-3">✨</span>
                        </div>
                      )}
                    </button>
                  </div>

                  {/* Login Link */}
                  <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">
                      Already have an account?{' '}
                      <Link
                        to="/login"
                        className="font-medium text-blue-600 hover:text-blue-500 transition-colors duration-200"
                      >
                        Sign in here
                      </Link>
                    </p>
                  </div>

                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;