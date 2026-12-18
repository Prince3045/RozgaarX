import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../api/axiosConfig';
import {
  ArrowLeft,
  ShieldCheck,
  Users,
  Briefcase,
  Mail,
  MapPin,
  Phone,
  CheckCircle2,
  Send,
  FileText,
  Lock,
  Wrench,
  ArrowRight,
  Clock,
  Sparkles,
} from 'lucide-react';

const FOOTER_TABS = [
  { label: 'About', path: '/about' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
  { label: 'Privacy', path: '/privacy' },
  { label: 'Terms', path: '/terms' },
];

/**
 * Shared layout shell for all informational and legal footer pages.
 */
const InfoPageShell = ({ badge, title, subtitle, icon: Icon, children }) => {
  const { pathname } = useLocation();

  return (
    <div className="flex-grow bg-gray-50 dark:bg-gray-950 py-10 sm:py-14 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link
            to="/"
            className="inline-flex items-center px-3.5 py-2 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-primary-500/50 hover:text-primary-600 dark:hover:text-primary-400 shadow-sm transition-all"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>

          <nav aria-label="Company and legal pages" className="flex flex-wrap gap-1.5">
            {FOOTER_TABS.map((tab) => {
              const active = pathname === tab.path;
              return (
                <Link
                  key={tab.path}
                  to={tab.path}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    active
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-300 bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-700'
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg dark:shadow-none border border-gray-200/80 dark:border-gray-800 overflow-hidden transition-colors">
          <div className="relative px-6 py-9 sm:px-10 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
            <div className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-primary-500/10 dark:bg-primary-500/15 blur-2xl" />
            <div className="relative z-10">
              <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full bg-primary-50 dark:bg-primary-950/70 border border-primary-200/70 dark:border-primary-800/70 mb-4">
                {Icon && <Icon className="h-4 w-4 text-primary-600 dark:text-primary-400" />}
                <span className="text-xs font-semibold uppercase tracking-wider text-primary-700 dark:text-primary-300">
                  {badge}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-3 text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl leading-relaxed">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="px-6 py-8 sm:px-10 space-y-8 text-gray-700 dark:text-gray-200 leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

const SectionBlock = ({ title, children }) => (
  <section className="space-y-3 pl-4 border-l-2 border-primary-500/40">
    <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
    <div className="text-sm sm:text-base text-gray-600 dark:text-gray-300 space-y-2">{children}</div>
  </section>
);

/**
 * About RozgaarX informational page.
 */
export const AboutPage = () => (
  <InfoPageShell
    badge="Company"
    title="About RozgaarX"
    subtitle="Smart work. Stable income. Connecting skilled neighborhood professionals with reliable opportunities."
    icon={Wrench}
  >
    <SectionBlock title="Our Mission">
      <p>
        RozgaarX was built to bridge the trust and discovery gap in the local service economy. Millions of skilled
        professionals—electricians, plumbers, carpenters, mechanics, and technicians—rely on word-of-mouth for daily
        work, while households struggle to find verified, dependable help on demand.
      </p>
      <p>
        Our platform empowers workers with direct bookings, transparent pricing, and verified digital profiles, while
        giving customers fast matching, live job tracking, and secure payment workflows.
      </p>
    </SectionBlock>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
      {[
        {
          icon: ShieldCheck,
          title: 'Verified Profiles',
          desc: 'OTP-verified accounts and transparent review histories build neighborhood trust.',
        },
        {
          icon: Users,
          title: 'Direct Connection',
          desc: 'Real-time WebSocket alerts connect customers with nearby workers within seconds.',
        },
        {
          icon: Briefcase,
          title: 'Fair Earnings',
          desc: 'Workers set their own rates, manage availability, and track completed jobs cleanly.',
        },
      ].map((item) => (
        <div
          key={item.title}
          className="p-5 rounded-xl bg-gray-50 dark:bg-gray-800/70 border border-gray-200/80 dark:border-gray-700/80 hover:border-primary-500/40 transition-colors"
        >
          <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-950/70 flex items-center justify-center mb-3">
            <item.icon className="h-5 w-5 text-primary-600 dark:text-primary-400" />
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">{item.desc}</p>
        </div>
      ))}
    </div>

    <div className="pt-4 flex flex-wrap gap-3">
      <Link
        to="/customer-dashboard"
        className="inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gray-900 dark:bg-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 shadow-sm transition-colors"
      >
        Explore Services <ArrowRight className="ml-2 h-4 w-4" />
      </Link>
      <Link
        to="/signup"
        className="inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 shadow-sm transition-colors"
      >
        Join as a Worker
      </Link>
    </div>
  </InfoPageShell>
);

/**
 * Careers & Worker onboarding opportunities page.
 */
export const CareersPage = () => {
  const openings = [
    {
      role: 'Skilled Service Professionals (All Trades)',
      type: 'Flexible • Local Neighborhoods',
      badge: 'High Demand',
      desc: 'Electricians, plumbers, carpenters, AC technicians, and painters looking for consistent daily bookings.',
      ctaText: 'Register as Worker',
      ctaLink: '/signup',
    },
    {
      role: 'Full-Stack Java / React Engineer',
      type: 'Remote • Engineering',
      badge: 'Tech Team',
      desc: 'Help scale our Spring Boot REST APIs, real-time STOMP WebSockets, and responsive React experiences.',
      ctaText: 'Apply via Contact',
      ctaLink: '/contact',
    },
    {
      role: 'Community & Worker Onboarding Associate',
      type: 'Hybrid • Operations',
      badge: 'Operations',
      desc: 'Assist local professionals with verification, onboarding, and quality standards across service zones.',
      ctaText: 'Reach Out',
      ctaLink: '/contact',
    },
  ];

  return (
    <InfoPageShell
      badge="Careers"
      title="Work With RozgaarX"
      subtitle="Whether you are a skilled tradesperson seeking steady work or a builder shaping local commerce, there is a place for you here."
      icon={Briefcase}
    >
      <div className="space-y-4">
        {openings.map((job) => (
          <div
            key={job.role}
            className="p-5 sm:p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/90 dark:bg-gray-800/60 hover:border-primary-500/50 transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="inline-flex items-center text-xs font-semibold text-primary-700 dark:text-primary-300 bg-primary-100 dark:bg-primary-950/80 border border-primary-200 dark:border-primary-800/70 px-2.5 py-0.5 rounded-full">
                  {job.type}
                </span>
                <span className="inline-flex items-center text-xs font-medium text-gray-600 dark:text-gray-300 bg-gray-200/70 dark:bg-gray-700/70 px-2.5 py-0.5 rounded-full">
                  <Sparkles className="h-3 w-3 mr-1 text-primary-500" />
                  {job.badge}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{job.role}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{job.desc}</p>
            </div>
            <Link
              to={job.ctaLink}
              className="shrink-0 inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 shadow-sm transition-colors"
            >
              {job.ctaText}
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </div>
        ))}
      </div>
    </InfoPageShell>
  );
};

/**
 * Contact support page with interactive inquiry form.
 */
export const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', topic: 'General Inquiry', message: '' });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedEmail = form.email.trim();
    if (!form.name.trim() || !trimmedEmail || !form.message.trim()) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address (e.g., name@gmail.com).');
      return;
    }
    setSending(true);
    setError('');
    try {
      await api.post('/contact', {
        name: form.name.trim(),
        email: trimmedEmail,
        message: `[${form.topic}] ${form.message.trim()}`,
      });
      setSubmitted(true);
      setForm({ name: '', email: '', topic: 'General Inquiry', message: '' });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Could not send your message right now. Please try emailing princekumargoyal30@gmail.com directly.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <InfoPageShell
      badge="Contact"
      title="Get in Touch"
      subtitle="Have a question about bookings, worker onboarding, or partnerships? Send us a message anytime."
      icon={Mail}
    >
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        <div className="md:col-span-2 space-y-4">
          <div className="p-5 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/80 space-y-5">
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-950/70 text-primary-600 dark:text-primary-400 shrink-0">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs uppercase font-semibold tracking-wider text-gray-500 dark:text-gray-400">
                  Email Support
                </p>
                <a
                  href="mailto:princekumargoyal30@gmail.com"
                  className="text-sm font-medium text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 break-all"
                >
                  princekumargoyal30@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-950/70 text-primary-600 dark:text-primary-400 shrink-0">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs uppercase font-semibold tracking-wider text-gray-500 dark:text-gray-400">
                  Support Hours
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-200">Mon – Sat, 9:00 AM – 7:00 PM IST</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-950/70 text-primary-600 dark:text-primary-400 shrink-0">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs uppercase font-semibold tracking-wider text-gray-500 dark:text-gray-400">
                  Region
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-200">India • Hyperlocal Service Network</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 pt-2 border-t border-gray-200 dark:border-gray-700">
              <Phone className="h-4 w-4 text-primary-500 mt-0.5 shrink-0" />
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Usually responds within a few hours via email.
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          {submitted ? (
            <div className="p-8 rounded-xl bg-primary-50 dark:bg-primary-950/50 border border-primary-200 dark:border-primary-800 text-center space-y-3">
              <CheckCircle2 className="h-11 w-11 text-primary-600 dark:text-primary-400 mx-auto" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Message Sent Successfully!</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Thank you for contacting RozgaarX. Your message has been delivered to our support inbox.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="inline-flex items-center px-4 py-2 rounded-xl text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@gmail.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">
                  Topic
                </label>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Worker Onboarding">Worker Onboarding / Careers</option>
                  <option value="Booking Support">Customer Booking Help</option>
                  <option value="Partnership">Business Partnership</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help you?"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              {error && (
                <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-sm text-red-700 dark:text-red-300">
                  {error}
                </div>
              )}
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 shadow-sm transition-colors"
              >
                <Send className="h-4 w-4 mr-2" /> {sending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </InfoPageShell>
  );
};

/**
 * Privacy Policy page.
 */
export const PrivacyPage = () => (
  <InfoPageShell
    badge="Legal"
    title="Privacy Policy"
    subtitle="Last updated: 2026. How RozgaarX collects, uses, and protects your information."
    icon={Lock}
  >
    <SectionBlock title="1. Information We Collect">
      <p>
        When you register as a Customer or Worker on RozgaarX, we collect your name, email address, phone number,
        encrypted password hash, and—for Workers—service skills, hourly rates, and neighborhood service location.
      </p>
    </SectionBlock>

    <SectionBlock title="2. How We Use Your Data">
      <p>
        Your information is used strictly to verify your identity via One-Time Passwords (OTP), match Customers with
        nearby Workers, deliver real-time booking updates, and display verified service reviews.
      </p>
    </SectionBlock>

    <SectionBlock title="3. Security & Storage">
      <p>
        Passwords are hashed using BCrypt and never stored in plain text. Session authentication relies on signed JWT
        tokens transmitted over HTTPS. We never sell personal contact details to third-party advertisers.
      </p>
    </SectionBlock>

    <SectionBlock title="4. Contact for Privacy Requests">
      <p>
        To request account data updates or deletion, contact us at{' '}
        <Link to="/contact" className="text-primary-600 dark:text-primary-400 font-medium underline">
          our Contact page
        </Link>
        .
      </p>
    </SectionBlock>
  </InfoPageShell>
);

/**
 * Terms of Service page.
 */
export const TermsPage = () => (
  <InfoPageShell
    badge="Legal"
    title="Terms of Service"
    subtitle="Last updated: 2026. Guidelines for using the RozgaarX marketplace safely and fairly."
    icon={FileText}
  >
    <SectionBlock title="1. Platform Role">
      <p>
        RozgaarX provides a digital marketplace connecting Customers seeking local household or trade services with
        independent skilled Workers. Workers are responsible for the quality, safety, and timely delivery of their
        services.
      </p>
    </SectionBlock>

    <SectionBlock title="2. Account Responsibility">
      <p>
        Users must provide accurate registration details, complete OTP verification truthfully, and safeguard their
        account credentials. Misleading listings, fake reviews, or abusive behavior may lead to account suspension.
      </p>
    </SectionBlock>

    <SectionBlock title="3. Bookings & Payments">
      <p>
        Job estimates and hourly rates are displayed transparently prior to confirmation. Customers agree to settle
        agreed charges promptly upon satisfactory job completion via supported payment channels.
      </p>
    </SectionBlock>

    <SectionBlock title="4. Updates to These Terms">
      <p>
        RozgaarX may revise these terms as new platform features are introduced. Continued use of the platform after
        updates constitutes acceptance of the revised terms.
      </p>
    </SectionBlock>
  </InfoPageShell>
);
