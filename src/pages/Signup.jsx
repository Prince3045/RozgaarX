import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  User,
  Briefcase,
  Mail,
  Phone,
  Lock,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import AuthShell, { AuthBanner } from '../components/AuthShell';

const Signup = () => {
  const { user, loading: authLoading, login } = useContext(AuthContext);
  const [role, setRole] = useState('CUSTOMER');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (authLoading) return;
    if (user) {
      if (user.role === 'ROLE_ADMIN') {
        navigate('/admin-dashboard', { replace: true });
      } else if (user.role === 'ROLE_CUSTOMER') {
        navigate('/customer-dashboard', { replace: true });
      } else {
        navigate('/worker-dashboard', { replace: true });
      }
    }
  }, [user, authLoading, navigate]);

  const handleSendOtp = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFeedback({ type: 'error', message: 'Please enter a valid email address first (e.g., name@gmail.com).' });
      return;
    }
    setOtpLoading(true);
    setFeedback(null);
    try {
      await api.post('/auth/otp/send', { recipient: trimmedEmail });
      setOtpSent(true);
      setFeedback({
        type: 'success',
        message: 'OTP sent! Check your email inbox (and Spam folder) for the 6-digit verification code.',
      });
    } catch (error) {
      console.error('OTP send failed:', error);
      setFeedback({
        type: 'error',
        message: error.response?.data?.message || 'Failed to send OTP email. Please try again.',
      });
    } finally {
      setOtpLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otpCode || otpCode.trim().length !== 6) {
      setFeedback({ type: 'error', message: 'Please enter the 6-digit OTP code from your email.' });
      return;
    }
    setOtpLoading(true);
    setFeedback(null);
    try {
      await api.post('/auth/otp/verify', { recipient: email.trim(), code: otpCode.trim() });
      setOtpVerified(true);
      setFeedback({
        type: 'success',
        message: 'Email verified! Complete your mobile number and password below to finish.',
      });
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error.response?.data?.message || 'Invalid or expired OTP. Please try again.',
      });
    } finally {
      setOtpLoading(false);
    }
  };

  const handleChangeEmail = () => {
    setOtpSent(false);
    setOtpVerified(false);
    setOtpCode('');
    setFeedback(null);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!otpVerified) {
      setFeedback({ type: 'error', message: 'Please verify your email address with OTP first.' });
      return;
    }

    setLoading(true);
    setFeedback(null);
    const payload = {
      name: e.target.name.value.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      password: e.target.password.value,
      role,
    };

    try {
      await api.post('/auth/register', payload);

      if (role === 'WORKER') {
        const loginRes = await api.post('/auth/login', {
          username: payload.phone || payload.email,
          password: payload.password,
        });
        login(loginRes.data);
        navigate('/register-worker', { replace: true });
      } else {
        navigate('/login', {
          state: { successMessage: 'Account created successfully! Please sign in with your details.' },
        });
      }
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error.response?.data?.message || 'Registration failed. Please verify your details and try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join RozgaarX as a customer or skilled service professional"
      sideHeading="Smart work. Stable income."
      sideDescription="Create a verified account in under a minute to book trusted local pros or start earning from nearby jobs."
    >
      <div className="space-y-5">
        {/* Role Switcher */}
        <div className="grid grid-cols-2 p-1 gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl border border-gray-200/70 dark:border-gray-700/70 transition-colors">
          <button
            type="button"
            className={`flex items-center justify-center space-x-2 py-2.5 text-sm font-semibold rounded-lg transition-all ${
              role === 'CUSTOMER'
                ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
            onClick={() => setRole('CUSTOMER')}
          >
            <User className="h-4 w-4" />
            <span>Customer</span>
          </button>
          <button
            type="button"
            className={`flex items-center justify-center space-x-2 py-2.5 text-sm font-semibold rounded-lg transition-all ${
              role === 'WORKER'
                ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
            onClick={() => setRole('WORKER')}
          >
            <Briefcase className="h-4 w-4" />
            <span>Worker</span>
          </button>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center space-x-3 text-xs font-medium">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full ${
              otpVerified
                ? 'bg-primary-100 dark:bg-primary-950/70 text-primary-700 dark:text-primary-300'
                : 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
            }`}
          >
            {otpVerified && <CheckCircle2 className="h-3.5 w-3.5 mr-1" />}
            1. Verify Email
          </span>
          <span className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full ${
              otpVerified
                ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
            }`}
          >
            2. Create Account
          </span>
        </div>

        <AuthBanner type={feedback?.type} message={feedback?.message} />

        <form className="space-y-4" onSubmit={handleSignup}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <User className="h-4 w-4 text-gray-400 dark:text-gray-500" />
              </div>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="block w-full pl-10 pr-3.5 py-2.5 border border-gray-300 dark:border-gray-700 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white bg-white dark:bg-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm transition-colors"
                placeholder="Enter your full name"
              />
            </div>
          </div>

          {/* Email Address with OTP Verification */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                Email Address
              </label>
              {otpSent && !otpVerified && (
                <button
                  type="button"
                  onClick={handleChangeEmail}
                  className="text-xs font-medium text-primary-600 dark:text-primary-400 hover:underline"
                >
                  Change email
                </button>
              )}
            </div>
            <div className="flex space-x-2">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  disabled={otpSent}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3.5 py-2.5 border border-gray-300 dark:border-gray-700 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white bg-white dark:bg-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm transition-colors disabled:bg-gray-100 dark:disabled:bg-gray-800/70 disabled:text-gray-500 dark:disabled:text-gray-400"
                  placeholder="you@gmail.com"
                />
              </div>
              {!otpVerified && (
                <button
                  type="button"
                  disabled={otpLoading || !email}
                  onClick={handleSendOtp}
                  className="px-4 py-2.5 border border-transparent text-sm font-semibold rounded-xl text-white bg-gray-900 dark:bg-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 disabled:opacity-50 transition-all shrink-0 flex items-center justify-center min-w-[100px]"
                >
                  {otpLoading ? (
                    <Loader2 className="animate-spin h-4 w-4" />
                  ) : otpSent ? (
                    'Resend'
                  ) : (
                    'Send OTP'
                  )}
                </button>
              )}
              {otpVerified && (
                <span className="flex items-center space-x-1.5 px-3.5 bg-primary-50 dark:bg-primary-950/70 text-primary-700 dark:text-primary-300 rounded-xl text-sm font-semibold border border-primary-200 dark:border-primary-800">
                  <ShieldCheck className="h-4 w-4 text-primary-500 shrink-0" />
                  <span>Verified</span>
                </span>
              )}
            </div>
          </div>

          {/* OTP Code Input */}
          {otpSent && !otpVerified && (
            <div className="bg-gray-50 dark:bg-gray-800/70 p-4 rounded-xl border border-gray-200 dark:border-gray-700 space-y-3 transition-all duration-300">
              <label htmlFor="otpCode" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                Enter 6-Digit Verification Code
              </label>
              <div className="flex space-x-2">
                <input
                  id="otpCode"
                  name="otpCode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  className="block w-full px-3 py-2.5 border border-gray-300 dark:border-gray-700 placeholder-gray-400 text-gray-900 dark:text-white bg-white dark:bg-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm text-center tracking-[0.35em] font-bold"
                  placeholder="••••••"
                />
                <button
                  type="button"
                  disabled={otpLoading || otpCode.length !== 6}
                  onClick={handleVerifyOtp}
                  className="px-4 py-2.5 border border-transparent text-sm font-semibold rounded-xl text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 transition-all shrink-0"
                >
                  {otpLoading ? 'Verifying...' : 'Verify Code'}
                </button>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                Check your email inbox (and Spam folder) for the 6-digit OTP code.
              </p>
            </div>
          )}

          {/* Mobile Number & Password */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">
                Mobile Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Phone className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                </div>
                <input
                  id="phone"
                  name="phone"
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="block w-full pl-10 pr-3.5 py-2.5 border border-gray-300 dark:border-gray-700 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white bg-white dark:bg-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm transition-colors"
                  placeholder="+91 98765 43210"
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
                  className="block w-full pl-10 pr-10 py-2.5 border border-gray-300 dark:border-gray-700 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white bg-white dark:bg-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm transition-colors"
                  placeholder="Strong password"
                />
                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !otpVerified}
            className="w-full flex items-center justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin h-4 w-4 mr-2" />
                Creating account...
              </>
            ) : (
              <>
                {role === 'WORKER' ? 'Continue as Worker' : 'Create Account'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </button>

          {!otpVerified && (
            <p className="text-xs text-center text-gray-500 dark:text-gray-400">
              Verify your email with OTP to enable account creation.
            </p>
          )}
        </form>

        <div className="pt-1 text-center text-sm">
          <span className="text-gray-600 dark:text-gray-400">Already have an account? </span>
          <Link to="/login" className="font-semibold text-primary-600 dark:text-primary-400 hover:underline">
            Sign in here
          </Link>
        </div>
      </div>
    </AuthShell>
  );
};

export default Signup;
