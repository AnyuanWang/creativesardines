const capabilities = [
  {
    title: "Product Design",
    description:
      "From messy startup ideas to polished interfaces, we design products that users actually want to use.",
    icon: "✨",
  },
  {
    title: "Data Visualization",
    description:
      "We transform complex datasets into clear, beautiful dashboards that tell the right story.",
    icon: "📊",
  },
  {
    title: "UX Research",
    description:
      "Understanding your users is the first step to solving their problems—we help you get there.",
    icon: "🔍",
  },
  {
    title: "Prototyping",
    description:
      "Rapid, interactive prototypes that let you test ideas before investing in development.",
    icon: "⚡",
  },
];

export default function Capabilities() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-4xl sm:text-5xl text-charcoal mb-4">
            What We Do
          </h2>
          <p className="text-xl text-charcoal/70 max-w-2xl mx-auto">
            We specialize in making complicated things feel simple
          </p>
        </div>

        {/* Capabilities grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {capabilities.map((capability) => (
            <div
              key={capability.title}
              className="group p-8 rounded-2xl bg-gradient-to-br from-cream to-teal/5 hover:from-teal/10 hover:to-blue/10 transition-all duration-300 hover:shadow-lg"
            >
              {/* Icon */}
              <div className="w-16 h-16 mb-6 flex items-center justify-center text-5xl group-hover:scale-110 transition-transform">
                {capability.icon}
              </div>

              {/* Title */}
              <h3 className="font-serif font-bold text-2xl text-charcoal mb-3">
                {capability.title}
              </h3>

              {/* Description */}
              <p className="text-charcoal/70 leading-relaxed">
                {capability.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
