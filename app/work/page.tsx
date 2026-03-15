import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Work — Creative Sardine",
  description: "Case studies and projects showcasing our UX design and data visualization work.",
};

const projects = [
  {
    id: 1,
    title: "FinTech Dashboard Redesign",
    client: "StartupX",
    tags: ["Data Visualization", "UX Design"],
    description: "Transforming complex financial data into actionable insights for early-stage investors",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    year: "2024",
  },
  {
    id: 2,
    title: "Retail Analytics Platform",
    client: "RetailCo",
    tags: ["Dashboard Design", "Analytics"],
    description: "Helping retailers understand customer behavior patterns at a glance",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    year: "2024",
  },
  {
    id: 3,
    title: "Mining Operations Hub",
    client: "MiningTech",
    tags: ["Data Viz", "Enterprise UX"],
    description: "Making safety metrics and operations data crystal clear for field teams",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=600&fit=crop",
    year: "2023",
  },
  {
    id: 4,
    title: "SaaS Product Onboarding",
    client: "CloudStart",
    tags: ["Product Design", "UX"],
    description: "Redesigning the first-time user experience to boost activation rates",
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&h=600&fit=crop",
    year: "2023",
  },
  {
    id: 5,
    title: "Supply Chain Dashboard",
    client: "LogisticsHub",
    tags: ["Data Visualization", "B2B"],
    description: "Visualizing global supply chain data for better decision-making",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop",
    year: "2023",
  },
  {
    id: 6,
    title: "Healthcare Portal Redesign",
    client: "MediCare",
    tags: ["UX Design", "Accessibility"],
    description: "Creating an accessible, user-friendly patient portal for all ages",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop",
    year: "2023",
  },
];

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-teal/10 to-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 rounded-full bg-teal/20 flex items-center justify-center">
              <span className="text-5xl">💼</span>
            </div>
          </div>
          <h1 className="font-serif font-bold text-5xl sm:text-6xl text-charcoal mb-6">
            Our Work
          </h1>
          <p className="text-xl sm:text-2xl text-charcoal/70 max-w-2xl mx-auto">
            From messy problems to elegant solutions—here's how we've helped
            our clients bring clarity to complexity.
          </p>
        </div>
      </section>

      {/* Projects grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/work/${project.id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="aspect-[4/3] bg-gradient-to-br from-teal/20 to-blue/20 overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-charcoal">
                    {project.year}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 bg-teal/10 text-teal rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-serif font-bold text-xl text-charcoal mb-2 group-hover:text-teal transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-charcoal/60 mb-3">{project.client}</p>
                  <p className="text-charcoal/70 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-blue/10 to-teal/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal mb-6">
            Ready to start your project?
          </h2>
          <p className="text-lg text-charcoal/70 mb-8">
            Let's talk about how we can help bring clarity to your complex
            challenges.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-teal text-cream px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue transition-all hover:scale-105 shadow-lg"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
