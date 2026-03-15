import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "FinTech Dashboard Redesign",
    client: "StartupX",
    tags: ["Data Visualization", "UX Design"],
    description: "Transforming complex financial data into actionable insights",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Retail Analytics Platform",
    client: "RetailCo",
    tags: ["Dashboard Design", "Analytics"],
    description: "Helping retailers understand customer behavior at a glance",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    title: "Mining Operations Hub",
    client: "MiningTech",
    tags: ["Data Viz", "Enterprise UX"],
    description: "Making safety metrics and operations data crystal clear",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=600&fit=crop",
  },
];

export default function FeaturedWork() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-cream to-teal/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-4xl sm:text-5xl text-charcoal mb-4">
            Featured Work
          </h2>
          <p className="text-xl text-charcoal/70">
            A glimpse at some of our recent projects
          </p>
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/work/${project.id}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="aspect-[4/3] bg-gradient-to-br from-teal/20 to-blue/20 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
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

        {/* View all link */}
        <div className="text-center mt-12">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-teal hover:text-blue font-semibold text-lg group"
          >
            View all projects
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
    </section>
  );
}
