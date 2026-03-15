import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-cream py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-teal flex items-center justify-center">
                <span className="text-2xl">🐟</span>
              </div>
              <span className="font-serif font-bold text-xl text-cream">
                Creative Sardine
              </span>
            </div>
            <p className="text-cream/70 text-sm leading-relaxed">
              Making the complex feel simple through thoughtful UX design and
              data visualization.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Navigate</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-cream/70 hover:text-teal transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="text-cream/70 hover:text-teal transition-colors"
                >
                  Work
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-cream/70 hover:text-teal transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-cream/70 hover:text-teal transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Get in touch</h3>
            <p className="text-cream/70 mb-4">
              Ready to work together?
            </p>
            <a
              href="mailto:hello@creativesardine.com"
              className="text-teal hover:text-blush transition-colors inline-block"
            >
              hello@creativesardine.com
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-cream/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-cream/50 text-sm">
            © {currentYear} Creative Sardine. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-cream/50 hover:text-teal transition-colors text-sm"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-cream/50 hover:text-teal transition-colors text-sm"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
