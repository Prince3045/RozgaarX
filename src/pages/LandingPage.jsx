import React from 'react';
import { ArrowRight, ShieldCheck, Clock, Star, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col flex-grow bg-white dark:bg-gray-900 transition-colors duration-200">
      {/* Hero Section */}
      <section className="relative bg-white dark:bg-gray-900 overflow-hidden transition-colors duration-200">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white dark:bg-gray-900 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 pt-20 transition-colors duration-200">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">Smart work.</span>{' '}
                  <span className="block text-primary-500 xl:inline">Stable income.</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 dark:text-gray-400 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Rozgaarx connects reliable informal workers with customers looking for quality service. Fast, secure, and professional.
                </p>
                <div className="mt-6 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-xl shadow">
                    <button onClick={() => navigate('/customer-dashboard')} className="w-full flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-semibold rounded-xl text-white bg-gray-900 hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 md:py-4 md:text-lg md:px-10 transition-all">
                      Find a Worker
                    </button>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <button onClick={() => navigate('/signup')} className="w-full flex items-center justify-center px-8 py-3.5 border border-primary-500/30 text-base font-semibold rounded-xl text-primary-700 dark:text-primary-300 bg-primary-100 dark:bg-primary-950/60 hover:bg-primary-200 dark:hover:bg-primary-900/60 md:py-4 md:text-lg md:px-10 transition-all">
                      Join as Worker
                    </button>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2">
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 mr-1">Popular:</span>
                  {['Electrician', 'Plumber', 'Carpenter', 'AC Repair', 'Painter'].map((service) => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => navigate('/customer-dashboard')}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-950/60 hover:text-primary-700 dark:hover:text-primary-300 border border-gray-200/80 dark:border-gray-700/80 transition-colors"
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <div className="h-auto py-10 sm:py-12 lg:py-0 w-full lg:h-full bg-gray-100 dark:bg-gray-800/70 flex items-center justify-center relative overflow-hidden transition-colors duration-200">
             <div className="absolute inset-0 bg-gradient-to-br from-primary-500/15 to-brandblue-500/15 dark:from-primary-500/10 dark:to-brandblue-500/10"></div>
             <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 sm:p-8 w-full max-w-xl">
                <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur p-5 rounded-2xl shadow-lg border border-gray-200/70 dark:border-gray-700/80 flex flex-col gap-2 sm:-translate-y-3 hover:-translate-y-4 transition-all duration-200">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-950/80 flex items-center justify-center">
                      <Wrench className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-primary-50 dark:bg-primary-950/70 text-primary-700 dark:text-primary-300 border border-primary-200/70 dark:border-primary-800/70">
                      Available Now
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white mt-1">Skilled Local Trades</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    Electricians, plumbers & carpenters ready near you.
                  </p>
                </div>

                <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur p-5 rounded-2xl shadow-lg border border-gray-200/70 dark:border-gray-700/80 flex flex-col gap-2 sm:translate-y-4 hover:translate-y-3 transition-all duration-200">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-brandblue-100 dark:bg-brandblue-950/80 flex items-center justify-center">
                      <Star className="w-5 h-5 text-brandblue-600 dark:text-brandblue-400" />
                    </div>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-brandblue-50 dark:bg-brandblue-950/70 text-brandblue-700 dark:text-brandblue-300 border border-brandblue-200/70 dark:border-brandblue-800/70">
                      4.9 ★ Rated
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white mt-1">Transparent Reviews</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    Pick pros backed by real neighborhood ratings.
                  </p>
                </div>

                <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur p-5 rounded-2xl shadow-lg border border-gray-200/70 dark:border-gray-700/80 flex flex-col gap-2 sm:-translate-y-1 hover:-translate-y-2 transition-all duration-200">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/70 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/70">
                      Verified
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white mt-1">ID & OTP Checked</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    Every worker profile is admin-verified for safety.
                  </p>
                </div>

                <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur p-5 rounded-2xl shadow-lg border border-gray-200/70 dark:border-gray-700/80 flex flex-col gap-2 sm:translate-y-6 hover:translate-y-5 transition-all duration-200">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950/70 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200/70 dark:border-purple-800/70">
                      Real-Time
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white mt-1">Live Job Tracking</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    Instant booking alerts, GPS arrival & UPI checkout.
                  </p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800/40 border-t border-b border-gray-100 dark:border-gray-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">How it works</h2>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">Getting a professional at your doorstep is as easy as 1-2-3</p>
          </div>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-white dark:bg-gray-800 shadow-md text-primary-500 dark:text-primary-400 mb-6 border border-gray-100 dark:border-gray-700 transform transition-transform hover:scale-110">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">1. Request Service</h3>
              <p className="text-gray-500 dark:text-gray-400">Enter your location and select the service you need right now.</p>
            </div>
            <div className="flex flex-col items-center text-center relative">
              <div className="hidden md:block absolute top-8 left-0 -ml-[50%] w-full border-t-2 border-dashed border-gray-300 dark:border-gray-700 z-0"></div>
              <div className="relative z-10 flex items-center justify-center h-16 w-16 rounded-full bg-white dark:bg-gray-800 shadow-md text-primary-500 dark:text-primary-400 mb-6 border border-gray-100 dark:border-gray-700 transform transition-transform hover:scale-110">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">2. Get Matched</h3>
              <p className="text-gray-500 dark:text-gray-400">We notify nearby verified professionals and connect you instantly.</p>
            </div>
             <div className="flex flex-col items-center text-center relative">
              <div className="hidden md:block absolute top-8 left-0 -ml-[50%] w-full border-t-2 border-dashed border-gray-300 dark:border-gray-700 z-0"></div>
              <div className="relative z-10 flex items-center justify-center h-16 w-16 rounded-full bg-white dark:bg-gray-800 shadow-md text-primary-500 dark:text-primary-400 mb-6 border border-gray-100 dark:border-gray-700 transform transition-transform hover:scale-110">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">3. Job Done</h3>
              <p className="text-gray-500 dark:text-gray-400">Service is delivered securely. Pay the professional and rate your experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white dark:bg-gray-900 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Why choose Rozgaarx?</h2>
              <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                We're committed to bringing trust, transparency, and high quality to the informal workforce sector.
              </p>
              <dl className="mt-10 space-y-8">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-50 dark:bg-green-950/30 text-primary-600 dark:text-primary-400">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <dt className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Verified Professionals</dt>
                    <dd className="mt-2 text-base text-gray-500 dark:text-gray-400">Every worker undergoes a strict identity and background check to ensure your safety.</dd>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-50 dark:bg-blue-950/30 text-brandblue-600 dark:text-brandblue-400">
                      <Star className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <dt className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Transparent Ratings</dt>
                    <dd className="mt-2 text-base text-gray-500 dark:text-gray-400">Honest reviews from your neighborhood help you pick the best worker for your job.</dd>
                  </div>
                </div>
              </dl>
            </div>
            <div className="mt-10 lg:mt-0">
               <div className="bg-gray-50 dark:bg-gray-800/80 rounded-2xl p-8 relative overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm transition-colors duration-200">
                  <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-primary-100 dark:bg-primary-950/40 opacity-50"></div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white relative z-10 mb-6">Are you a skilled worker?</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-8 relative z-10">Join our platform to get stable job opportunities, manage your bookings easily, and earn up to 40% more.</p>
                  <button onClick={() => navigate('/signup')} className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-gray-900 hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 transition-colors relative z-10">
                    Apply as Worker <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
                  </button>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Need this temporary import hack to make the hero visual work since Wrench is not imported at top
function Wrench(props) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>;
}

export default LandingPage;
