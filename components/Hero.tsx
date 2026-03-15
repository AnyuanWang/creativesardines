"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-teal/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        {/* Large sardine illustration placeholder */}
        <div className="mb-8 flex justify-center">
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-teal to-blue flex items-center justify-center shadow-xl animate-float">
            <span className="text-7xl sm:text-8xl">🐟</span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="font-serif font-bold text-5xl sm:text-6xl lg:text-7xl text-charcoal mb-6 leading-tight">
          We make the complex
          <br />
          <span className="text-teal">feel simple</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl sm:text-2xl text-charcoal/70 mb-12 max-w-2xl mx-auto leading-relaxed">
          UX design and data visualization for startups and enterprises
        </p>

        {/* CTA */}
        <Link
          href="/work"
          className="inline-block bg-teal text-cream px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue transition-all hover:scale-105 shadow-lg hover:shadow-xl"
        >
          See our work
        </Link>

        {/* Wavy divider at bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="w-full h-16 sm:h-20"
          >
            <path
              d="M0,60 C300,90 600,30 900,60 C1050,75 1150,90 1200,60 L1200,120 L0,120 Z"
              fill="#7DBBB9"
              opacity="0.1"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
