"use client";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Default is logged in

  return (
    <header className="backdrop-blur-xl bg-white/70 border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-black text-white rounded-lg flex items-center justify-center font-bold text-sm">
            PH
          </div>
          <span className="text-lg font-semibold text-gray-900">Product Helper</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">
            Features
          </a>
          <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition-colors">
            Pricing
          </a>
          {isLoggedIn ? (
            <a href="/generate" className="px-5 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors">
              Dashboard
            </a>
          ) : (
            <a href="/auth/login" className="px-5 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors">
              Sign in
            </a>
          )}
        </nav>

        <button className="md:hidden text-gray-900" onClick={() => setIsOpen(!isOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg flex flex-col py-4 md:hidden">
            <a href="#features" className="px-6 py-3 text-gray-600 hover:text-gray-900 transition-colors">Features</a>
            <a href="#pricing" className="px-6 py-3 text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
            {isLoggedIn ? (
              <a href="/generate" className="mx-6 mt-2 px-5 py-2 bg-black text-white text-sm font-medium rounded-lg text-center">
                Dashboard
              </a>
            ) : (
              <a href="/auth/login" className="mx-6 mt-2 px-5 py-2 bg-black text-white text-sm font-medium rounded-lg text-center">
                Sign in
              </a>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

const Hero = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Default is logged in

  const handleStartClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (isLoggedIn) {
      window.location.href = "/generate";
    } else {
      window.location.href = "/auth/login";
    }
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-20 sm:pt-28 md:pt-32 pb-16 sm:pb-20 md:pb-24 text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full text-xs font-medium text-gray-700 mb-8">
        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
        New: Multi-language support
      </div>
      
      <h1 className="text-6xl md:text-7xl font-bold tracking-tight text-gray-900 leading-[1.1] mb-6">
        Product descriptions
        <br />
        <span className="text-gray-400">that actually sell</span>
      </h1>
      
      <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto font-light">
        AI-powered content generation for modern marketplaces. Create SEO-optimized 
        titles, descriptions, and tags in seconds.
      </p>

      <div className="mt-12 flex flex-wrap justify-center gap-4">
        <a 
          href="#generate" 
          onClick={handleStartClick}
          className="px-7 py-3.5 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-all inline-flex items-center gap-2"
        >
          Start for free
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>
        <a href="#demo" className="px-7 py-3.5 bg-white text-gray-900 text-sm font-medium rounded-lg border border-gray-200 hover:border-gray-300 transition-all">
          View demo
        </a>
      </div>

      <div className="mt-24 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 pointer-events-none"></div>
        <div className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2.5 h-2.5 rounded-full bg-gray-300"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-gray-300"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-gray-300"></div>
          </div>
          <div className="space-y-4 text-left">
            <div className="h-3 bg-gray-100 rounded w-2/3"></div>
            <div className="h-3 bg-gray-100 rounded w-full"></div>
            <div className="h-3 bg-gray-100 rounded w-4/5"></div>
            <div className="mt-8 h-32 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-12 h-12 bg-black rounded-lg mx-auto mb-3 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <p className="text-sm text-gray-500 font-medium">AI Generation Ready</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ title, desc }: { title: string; desc: string }) => (
  <div className="group">
    <div className="h-12 w-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-gray-900 transition-colors">
      <div className="w-6 h-6 bg-gray-900 rounded group-hover:bg-white transition-colors"></div>
    </div>
    <h4 className="font-semibold text-lg text-gray-900 mb-2">{title}</h4>
    <p className="text-gray-600 leading-relaxed text-sm">{desc}</p>
  </div>
);

const Features = () => (
  <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 md:py-32">
    <div className="text-center mb-12 sm:mb-16 md:mb-20">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
        Everything you need
      </h2>
      <p className="text-lg sm:text-xl text-gray-600 font-light">
        Simple, powerful, efficient
      </p>
    </div>
    
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
      <FeatureCard 
        title="SEO Titles" 
        desc="Keyword-rich titles optimized for marketplace search algorithms. Rank higher, get discovered faster." 
      />
      <FeatureCard 
        title="Smart Copy" 
        desc="Professional descriptions that convert browsers into buyers. Long and short formats included." 
      />
      <FeatureCard 
        title="Auto Tags" 
        desc="Relevant keywords and tags generated instantly. Maximize your product's visibility automatically." 
      />
    </div>

    <div className="mt-20 sm:mt-28 md:mt-32 grid md:grid-cols-2 gap-10 sm:gap-12 md:gap-16 items-center">
      <div>
        <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 tracking-tight">Built for speed</h3>
        <p className="text-gray-600 text-base sm:text-lg leading-relaxed font-light mb-6">
          Generate complete product listings in under 10 seconds. No more hours spent writing descriptions. 
          Focus on what matters—growing your business.
        </p>
        <div className="flex gap-6 sm:gap-8 text-sm">
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">10s</div>
            <div className="text-gray-500">Generation time</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">95%</div>
            <div className="text-gray-500">Time saved</div>
          </div>
        </div>
      </div>
      <div className="bg-gray-100 rounded-2xl h-64 sm:h-80"></div>
    </div>
  </section>
);

const PricingCard = ({ plan, price, features, highlight }: { plan: string; price: string; features: string[]; highlight?: boolean }) => (
  <div className={`bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 border transition-all ${
    highlight 
      ? "border-gray-900 shadow-lg" 
      : "border-gray-200 hover:border-gray-300"
  }`}>
    <div className="mb-6 sm:mb-8">
      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">{plan}</h3>
      <div className="flex items-baseline gap-1">
        <span className="text-4xl sm:text-5xl font-bold text-gray-900">{price}</span>
        <span className="text-gray-500 text-sm">/month</span>
      </div>
    </div>
    
    <ul className="space-y-3 mb-6 sm:mb-8">
      {features.map((f, idx) => (
        <li key={idx} className="flex items-start gap-3 text-sm text-gray-600">
          <svg className="w-5 h-5 text-gray-900 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span>{f}</span>
        </li>
      ))}
    </ul>
    
    <button className={`w-full py-3 rounded-lg text-sm font-medium transition-all ${
      highlight
        ? "bg-black text-white hover:bg-gray-800"
        : "bg-gray-100 text-gray-900 hover:bg-gray-200"
    }`}>
      Get started
    </button>
  </div>
);

const Pricing = () => (
  <section id="pricing" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 md:py-32">
    <div className="text-center mb-12 sm:mb-16 md:mb-20">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
        Simple pricing
      </h2>
      <p className="text-lg sm:text-xl text-gray-600 font-light">
        No hidden fees. Cancel anytime.
      </p>
    </div>
    
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
      <PricingCard 
        plan="Starter" 
        price="$2" 
        features={[
          "50 generations/month",
          "Basic SEO optimization",
          "Text export",
          "1 marketplace",
          "Email support"
        ]} 
      />
      <PricingCard 
        plan="Pro" 
        price="$9" 
        features={[
          "500 generations/month",
          "All marketplaces",
          "Multi-language",
          "Advanced SEO",
          "Priority support",
          "Analytics"
        ]} 
        highlight
      />
      <PricingCard 
        plan="Business" 
        price="$14" 
        features={[
          "Unlimited generations",
          "Team collaboration",
          "CSV bulk export",
          "API access",
          "Dedicated manager",
          "Custom integration"
        ]} 
      />
    </div>
  </section>
);

const Footer = () => (
  <footer className="border-t border-gray-100 py-8 sm:py-10 md:py-12 mt-20 sm:mt-28 md:mt-32">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 sm:gap-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center font-bold text-xs">
            PH
          </div>
          <span className="font-semibold text-gray-900">Product Helper</span>
        </div>
        
        <div className="flex flex-wrap gap-6 sm:gap-8 text-sm text-gray-600">
          <a href="#" className="hover:text-gray-900 transition-colors">Twitter</a>
          <a href="#" className="hover:text-gray-900 transition-colors">GitHub</a>
          <a href="#" className="hover:text-gray-900 transition-colors">Privacy</a>
          <a href="#" className="hover:text-gray-900 transition-colors">Terms</a>
        </div>
      </div>
      
      <div className="mt-8 text-center md:text-left text-sm text-gray-500">
        © 2024 Product Helper. All rights reserved.
      </div>
    </div>
  </footer>
);

export default function Home() {
  return (
    <div className="min-h-screen bg-white antialiased">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Footer />
    </div>
  );
}