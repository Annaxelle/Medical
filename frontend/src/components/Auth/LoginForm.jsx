import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

const LoginForm = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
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
      await login(formData);
      toast.success('Login successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 lg:bg-gradient-to-br lg:from-indigo-900 lg:to-blue-500 overflow-hidden">
      {/* Left Panel (uses the continuous gradient from parent) */}
      <div className="relative hidden lg:flex items-center justify-center p-12 text-white">
        <div className="max-w-md">
          <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center mb-6 shadow-medical">
            <span className="text-3xl">🏥</span>
          </div>
          <h1 className="text-3xl font-bold">DMS Hospital Medical LMS</h1>
          <p className="mt-3 text-blue-100 text-lg">Advancing Healthcare Through Continuous Learning</p>
          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-sm text-blue-100">Trusted by Professionals</p>
              <p className="mt-1 text-2xl font-semibold">10k+</p>
            </div>
            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-sm text-blue-100">Courses Available</p>
              <p className="mt-1 text-2xl font-semibold">120+</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex items-center justify-center py-12 px-6 bg-white lg:bg-transparent">
        <div className="w-full max-w-md lg:rounded-2xl lg:shadow-medical-lg lg:bg-white lg:p-10 lg:m-12">
          <div className="mb-8 text-center lg:text-left">
            <h2 className="text-3xl font-extrabold text-gray-900">Welcome Back</h2>
            <p className="mt-2 text-sm text-gray-600">Sign in to your account</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Email - floating label */}
            <div className="relative">
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className={`peer w-full px-4 pt-6 pb-2 rounded-lg placeholder-transparent transition-all ring-1 focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                  errors.email ? 'ring-red-500' : 'ring-gray-200'
                }`}
              />
              <label
                htmlFor="email"
                className="absolute left-3 top-2 text-xs text-gray-500 transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600 bg-white px-1"
              >
                Email Address
              </label>
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
            </div>

            {/* Password - floating label with toggle */}
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className={`peer w-full px-4 pt-6 pb-2 pr-12 rounded-lg placeholder-transparent transition-all ring-1 focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                  errors.password ? 'ring-red-500' : 'ring-gray-200'
                }`}
              />
              <label
                htmlFor="password"
                className="absolute left-3 top-2 text-xs text-gray-500 transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600 bg-white px-1"
              >
                Password
              </label>
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
              {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
            </div>

            {/* Remember + forgot */}
            <div className="flex items-center justify-between">
              <label htmlFor="remember-me" className="inline-flex items-center gap-2 text-sm text-gray-700">
                <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                Remember me
              </label>
              <a href="#" className="text-sm text-blue-600 hover:text-blue-500">Forgot password?</a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition"
            >
              {loading ? (
                <div className="flex items-center justify-center"><div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>Signing in...</div>
              ) : (
                'Sign In'
              )}
            </button>

            <p className="text-center text-sm text-gray-600">
              Don't have an account?{' '}
              <Link to="/register" className="font-medium text-blue-600 hover:text-blue-500">Sign up here</Link>
            </p>
          </form>

          <p className="mt-8 text-center text-xs text-gray-500">DMS Hospital Medical Learning Management System</p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;