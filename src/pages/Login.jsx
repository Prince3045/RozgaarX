import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import AuthShell, { AuthBanner } from '../components/AuthShell';
import api from '../api/axiosConfig';

const Login = () => {
  const { user, loading, login } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.successMessage) {
      setFeedback({ type: 'success', message: location.state.successMessage });
    }
  }, [location.state]);

  useEffect(() => {
    if (loading) return;
    if (user) {
      if (user.role === 'ROLE_ADMIN') {
        navigate('/admin-dashboard', { replace: true });
      } else if (user.role === 'ROLE_CUSTOMER') {
        navigate('/customer-dashboard', { replace: true });
      } else {
        navigate('/worker-dashboard', { replace: true });
      }
    }
  }, [user, loading, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const payload = {
        username: e.target.identifier.value.trim(),
        password: e.target.password.value,
      };
      const res = await api.post('/auth/login', payload);
      login(res.data);
      if (res.data.role === 'ROLE_ADMIN') {
        navigate('/admin-dashboard', { replace: true });
      } else if (res.data.role === 'ROLE_CUSTOMER') {
        navigate('/customer-dashboard', { replace: true });
      } else {
        navigate('/worker-dashboard', { replace: true });
      }
    } catch (err) {
      console.error('Login submit error:', err);
      setFeedback({
        type: 'error',
        message: 'Invalid email/mobile or password. Please double-check your details and try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in with your registered email or mobile number"
      sideHeading="Reliable local services, just one click away."
      sideDescription="Manage bookings, connect with verified professionals nearby, and track ongoing jobs in real time."
    >
      <form className="space-y-5" onSubmit={handleLogin}>
        <AuthBanner type={feedback?.type} message={feedback?.message} />

        <div className="space-y-4">
          <div>
            <label htmlFor="identifier" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">
              Email or Mobile Number
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Mail className="h-4 w-4 text-gray-400 dark:text-gray-500" />
              </div>
              <input
                id="identifier"
                name="identifier"
                type="text"
                required
                className="block w-full pl-10 pr-3.5 py-3 border border-gray-300 dark:border-gray-700 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white bg-white dark:bg-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm transition-colors"
                placeholder="you@gmail.com or 9876543210"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-gray-400 dark:text-gray-500" />
              </div>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                className="block w-full pl-10 pr-10 py-3 border border-gray-300 dark:border-gray-700 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white bg-white dark:bg-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm transition-colors"
                placeholder="Enter your password"
              />
              <button
                type="button"
                aria-label="Toggle password visibility"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="inline-flex items-center cursor-pointer text-gray-600 dark:text-gray-300">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 dark:border-gray-700 rounded bg-white dark:bg-gray-800"
            />
            <span className="ml-2">Remember me</span>
          </label>

          <Link
            to="/contact"
            className="font-medium text-primary-600 dark:text-primary-400 hover:text-primary-500 transition-colors"
          >
            Need help signing in?
          </Link>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full flex items-center justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-60 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all"
        >
          {submitting ? (
            <>
              <Loader2 className="animate-spin h-4 w-4 mr-2" />
              Signing in...
            </>
          ) : (
            <>
              Sign in
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </button>

        <div className="pt-2 text-center text-sm">
          <span className="text-gray-600 dark:text-gray-400">Don&apos;t have an account? </span>
          <Link to="/signup" className="font-semibold text-primary-600 dark:text-primary-400 hover:underline">
            Create one now
          </Link>
        </div>
      </form>
    </AuthShell>
  );
};

export default Login;
