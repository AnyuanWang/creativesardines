import Link from "next/link";

export default function AboutTeaser() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-teal/5 to-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image/Illustration */}
          <div className="order-2 lg:order-1">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-teal/20 to-blue/20 overflow-hidden shadow-xl">
              {/* Placeholder for team photo */}
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">🐟🐟🐟</div>
                  <p className="text-teal font-serif text-xl">
                    Small team, big impact
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-charcoal mb-6">
              Why sardines?
            </h2>
            <div className="space-y-4 text-lg text-charcoal/80 leading-relaxed">
              <p>
                Sardines are small but mighty. They swim together, punch above
                their weight, and get things done efficiently.
              </p>
              <p>
                That's exactly how we work. We're a tight-knit team that brings
                enterprise-level design expertise to early-stage startups and
                established companies alike.
              </p>
              <p className="text-teal font-medium">
                No bloated processes, no corporate runaround—just smart,
                dedicated designers who care about your success.
              </p>
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 mt-8 text-teal hover:text-blue font-semibold text-lg group"
            >
              Meet the team
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
