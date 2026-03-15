import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-br from-teal to-blue relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-cream/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blush/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Small sardine */}
        <div className="mb-8 flex justify-center">
          <div className="w-20 h-20 rounded-full bg-cream/20 flex items-center justify-center">
            <span className="text-5xl">🐟</span>
          </div>
        </div>

        {/* Headline */}
        <h2 className="font-serif font-bold text-4xl sm:text-5xl text-cream mb-6">
          Got a messy problem?
          <br />
          Let's untangle it together.
        </h2>

        {/* Description */}
        <p className="text-xl text-cream/90 mb-10 max-w-2xl mx-auto">
          Whether you're launching a new product or drowning in data, we'd love
          to hear from you.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/contact"
            className="bg-cream text-teal px-8 py-4 rounded-full text-lg font-semibold hover:bg-white transition-all hover:scale-105 shadow-lg"
          >
            Start a conversation
          </Link>
          <a
            href="mailto:hello@creativesardine.com"
            className="border-2 border-cream text-cream px-8 py-4 rounded-full text-lg font-semibold hover:bg-cream/10 transition-all"
          >
            hello@creativesardine.com
          </a>
        </div>
      </div>

      {/* Wavy divider at bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-16"
        >
          <path
            d="M0,60 C300,20 600,100 900,60 C1050,40 1150,80 1200,60 L1200,120 L0,120 Z"
            fill="#2D2A26"
          />
        </svg>
      </div>
    </section>
  );
}
