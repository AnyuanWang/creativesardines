import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us — Creative Sardine",
  description: "Learn about the team behind Creative Sardine and why we love making the complex feel simple.",
};

const team = [
  {
    name: "Alex Rivera",
    role: "Lead Designer",
    bio: "Former product designer at big tech, now helping startups punch above their weight.",
    emoji: "🐟",
  },
  {
    name: "Sam Chen",
    role: "Data Viz Specialist",
    bio: "Turning spreadsheets into stories and dashboards into decision-making tools.",
    emoji: "🐟",
  },
  {
    name: "Jordan Lee",
    role: "UX Researcher",
    bio: "User advocate and problem detective—loves finding the 'why' behind user behavior.",
    emoji: "🐟",
  },
  {
    name: "Taylor Morgan",
    role: "Product Designer",
    bio: "Pixel perfectionist with a soft spot for smooth interactions and delightful micro-animations.",
    emoji: "🐟",
  },
];

const values = [
  {
    title: "Small but mighty",
    description:
      "We're a lean team that moves fast and stays focused. No bureaucracy, no runaround—just good work.",
    icon: "💪",
  },
  {
    title: "Clarity over complexity",
    description:
      "Whether it's a messy startup idea or a dense dataset, our job is to make things simple and usable.",
    icon: "✨",
  },
  {
    title: "Partnership, not just projects",
    description:
      "We're not here to take orders—we're here to collaborate, challenge assumptions, and find the best solution together.",
    icon: "🤝",
  },
  {
    title: "Thoughtful, not trendy",
    description:
      "We care about what works, not what's flashy. Good design solves real problems.",
    icon: "🧠",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-blue/10 to-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6 flex justify-center">
              <div className="flex gap-2">
                <div className="w-16 h-16 rounded-full bg-teal/20 flex items-center justify-center">
                  <span className="text-4xl">🐟</span>
                </div>
                <div className="w-16 h-16 rounded-full bg-blue/20 flex items-center justify-center">
                  <span className="text-4xl">🐟</span>
                </div>
                <div className="w-16 h-16 rounded-full bg-blush/20 flex items-center justify-center">
                  <span className="text-4xl">🐟</span>
                </div>
              </div>
            </div>
            <h1 className="font-serif font-bold text-5xl sm:text-6xl text-charcoal mb-6">
              Small team, big impact
            </h1>
            <p className="text-xl sm:text-2xl text-charcoal/70 leading-relaxed">
              We're Creative Sardine—a tight-knit team of designers who believe
              that complexity is a design challenge, not a fact of life.
            </p>
          </div>
        </div>
      </section>

      {/* Why sardines section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-charcoal mb-6">
              Why sardines?
            </h2>
          </div>
          <div className="space-y-6 text-lg text-charcoal/80 leading-relaxed max-w-3xl mx-auto">
            <p>
              Sardines are small fish that swim together in tight formations.
              They're coordinated, efficient, and surprisingly powerful when
              they work as a unit. Despite their size, they punch well above
              their weight.
            </p>
            <p>
              Sound familiar? That's exactly how we operate. We're a small team,
              but we bring enterprise-level design expertise to every project.
              No bloated processes, no endless meetings—just smart, dedicated
              designers who care deeply about solving your problems.
            </p>
            <p className="text-teal font-medium text-xl">
              We stay nimble so we can deliver big results without the big
              agency overhead.
            </p>
          </div>
        </div>
      </section>

      {/* Values section */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-cream to-teal/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-charcoal mb-4">
              How we work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="font-serif font-bold text-2xl text-charcoal mb-3">
                  {value.title}
                </h3>
                <p className="text-charcoal/70 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-charcoal mb-4">
              Meet the team
            </h2>
            <p className="text-xl text-charcoal/70">
              The sardines swimming behind the scenes
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="text-center group"
              >
                {/* Photo placeholder */}
                <div className="w-40 h-40 mx-auto mb-4 rounded-full bg-gradient-to-br from-teal/20 to-blue/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <span className="text-7xl">{member.emoji}</span>
                </div>
                <h3 className="font-serif font-bold text-xl text-charcoal mb-1">
                  {member.name}
                </h3>
                <p className="text-teal font-medium mb-3">{member.role}</p>
                <p className="text-sm text-charcoal/70 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-teal to-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-cream mb-6">
            Want to work with us?
          </h2>
          <p className="text-lg text-cream/90 mb-8">
            We're always excited to take on new challenges and help great teams
            solve complex problems.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-cream text-teal px-8 py-4 rounded-full text-lg font-semibold hover:bg-white transition-all hover:scale-105 shadow-lg"
          >
            Let's talk
          </Link>
        </div>
      </section>
    </div>
  );
}
