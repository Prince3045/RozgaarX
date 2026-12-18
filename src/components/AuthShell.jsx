import React from 'react';
import { Wrench, ShieldCheck, Clock, Star, AlertCircle, CheckCircle2 } from 'lucide-react';

/**
 * Shared inline alert banner replacing browser alert() popups across auth pages.
 */
export const AuthBanner = ({ type = 'error', message }) => {
  if (!message) return null;
  const isSuccess = type === 'success';
  return (
    <div
      role="alert"
      className={`flex items-start space-x-2.5 p-3.5 rounded-xl border text-sm font-medium ${
        isSuccess
          ? 'bg-primary-50 dark:bg-primary-950/60 border-primary-200 dark:border-primary-800 text-primary-800 dark:text-primary-200'
          : 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
      }`}
    >
      {isSuccess ? (
        <CheckCircle2 className="h-5 w-5 text-primary-600 dark:text-primary-400 shrink-0 mt-0.5" />
      ) : (
        <AlertCircle className="h-5 w-5 text-red-500 dark:text-red-400 shrink-0 mt-0.5" />
      )}
      <span>{message}</span>
    </div>
  );
};

/**
 * Split-card authentication wrapper with branded showcase panel and form container.
 */
const AuthShell = ({ title, subtitle, sideHeading, sideDescription, children }) => (
  <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gray-50 dark:bg-gray-950 py-10 px-4 sm:px-6 lg:px-8 transition-colors">
    <div className="max-w-4xl w-full bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-gray-200/80 dark:border-gray-800 overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors">
      {/* Left Branded Showcase Panel */}
      <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-9 bg-gradient-to-br from-gray-900 via-gray-900 to-primary-950 text-white overflow-hidden">
        <div className="pointer-events-none absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-primary-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -top-12 -left-12 w-40 h-40 rounded-full bg-brandblue-500/15 blur-2xl" />

        <div className="relative z-10">
          <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm mb-6">
            <Wrench className="h-4 w-4 text-primary-400" />
            <span className="text-xs font-semibold tracking-wide text-primary-300">ROZGAARX PLATFORM</span>
          </div>
          <h2 className="text-2xl xl:text-3xl font-extrabold leading-tight">
            {sideHeading}
          </h2>
          <p className="mt-3 text-sm text-gray-300 leading-relaxed">
            {sideDescription}
          </p>
        </div>

        <div className="relative z-10 space-y-4 mt-8">
          {[
            { icon: ShieldCheck, title: 'OTP & ID Verified', desc: 'Trusted neighborhood professionals' },
            { icon: Clock, title: 'Real-Time Matching', desc: 'Live job alerts and arrival updates' },
            { icon: Star, title: 'Transparent Pricing', desc: 'Clear rates and verified reviews' },
          ].map((item) => (
            <div key={item.title} className="flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-white/10 text-primary-400 shrink-0">
                <item.icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="text-xs text-gray-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
        <div className="mb-6">
          <div className="lg:hidden flex justify-center mb-4">
            <div className="flex items-center justify-center h-14 w-14 rounded-2xl bg-primary-50 dark:bg-primary-950/70 border border-primary-200/70 dark:border-primary-800/70">
              <Wrench className="h-7 w-7 text-primary-600 dark:text-primary-400" />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white text-center lg:text-left">
            {title}
          </h1>
          <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-400 text-center lg:text-left">
            {subtitle}
          </p>
        </div>

        {children}
      </div>
    </div>
  </div>
);

export default AuthShell;
