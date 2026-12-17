import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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
} from 'lucide-react';

/**
 * Shared layout shell for all informational and legal footer pages.
 */
const InfoPageShell = ({ badge, title, subtitle, icon: Icon, children }) => (
  <div className="flex-grow bg-gray-50 dark:bg-gray-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
    <div className="max-w-4xl mx-auto">
      <Link
        to="/"
        className="inline-flex items-center text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Home
      </Link>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden transition-colors">
        <div className="px-6 py-8 sm:px-10 border-b border-gray-100 dark:border-gray-800 bg-gradient-to-r from-primary-50/70 to-transparent dark:from-primary-950/20">
          <div className="flex items-center space-x-3 mb-3">
            {Icon && (
              <div className="p-2.5 rounded-xl bg-primary-100 dark:bg-primary-950/50 text-primary-600 dark:text-primary-400">
                <Icon className="h-6 w-6" />
              </div>
            )}
            <span className="text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
              {badge}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

        <div className="px-6 py-8 sm:px-10 space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  </div>
);

const SectionBlock = ({ title, children }) => (
  <section className="space-y-3">
    <h2 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
    <div className="text-sm sm:text-base text-gray-600 dark:text-gray-400 space-y-2">{children}</div>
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
          className="p-5 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-800"
        >
          <item.icon className="h-6 w-6 text-primary-500 mb-3" />
          <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
        </div>
      ))}
    </div>

    <div className="pt-4 flex flex-wrap gap-3">
      <Link
        to="/customer-dashboard"
        className="inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-gray-900 dark:bg-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
      >
        Explore Services <ArrowRight className="ml-2 h-4 w-4" />
      </Link>
      <Link
        to="/signup"
        className="inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-semibold text-primary-700 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/40 hover:bg-primary-100 dark:hover:bg-primary-950/70 transition-colors"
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
      desc: 'Electricians, plumbers, carpenters, AC technicians, and painters looking for consistent daily bookings.',
      ctaText: 'Register as Worker',
      ctaLink: '/signup',
    },
    {
      role: 'Full-Stack Java / React Engineer',
      type: 'Remote • Engineering',
      desc: 'Help scale our Spring Boot REST APIs, real-time STOMP WebSockets, and responsive React experiences.',
      ctaText: 'Apply via Contact',
      ctaLink: '/contact',
    },
    {
      role: 'Community & Worker Onboarding Associate',
      type: 'Hybrid • Operations',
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
            className="p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-800/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div>
              <span className="inline-block text-xs font-medium text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/40 px-2.5 py-1 rounded-full mb-2">
                {job.type}
              </span>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{job.role}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{job.desc}</p>
            </div>
            <Link
              to={job.ctaLink}
              className="shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 transition-colors"
            >
              {job.ctaText}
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
  const [form, setForm] = useState({ name: '', email: '', message: '' });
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
      await api.post('/contact', form);
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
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
        <div className="md:col-span-2 space-y-5">
          <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 space-y-4">
            <div className="flex items-start space-x-3">
              <Mail className="h-5 w-5 text-primary-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs uppercase font-semibold text-gray-500 dark:text-gray-400">Email Support</p>
                <a
                  href="mailto:princekumargoyal30@gmail.com"
                  className="text-sm font-medium text-gray-900 dark:text-white hover:text-primary-500 break-all"
                >
                  princekumargoyal30@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Phone className="h-5 w-5 text-primary-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs uppercase font-semibold text-gray-500 dark:text-gray-400">Hours</p>
                <p className="text-sm text-gray-700 dark:text-gray-300">Mon – Sat, 9:00 AM – 7:00 PM IST</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-primary-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs uppercase font-semibold text-gray-500 dark:text-gray-400">Region</p>
                <p className="text-sm text-gray-700 dark:text-gray-300">India • Hyperlocal Service Network</p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          {submitted ? (
            <div className="p-6 rounded-xl bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50 text-center space-y-3">
              <CheckCircle2 className="h-10 w-10 text-green-500 mx-auto" />
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Message Received!</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Thank you for contacting RozgaarX. Our team will get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help you?"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              {error && (
                <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-sm text-red-700 dark:text-red-300">
                  {error}
                </div>
              )}
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-gray-900 dark:bg-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 disabled:opacity-50 transition-colors"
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
        <Link to="/contact" className="text-primary-600 dark:text-primary-400 underline">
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
