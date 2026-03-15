"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-teal flex items-center justify-center transition-transform group-hover:scale-105">
              <span className="text-2xl sm:text-3xl">🐟</span>
            </div>
            <span className="font-serif font-bold text-xl sm:text-2xl text-charcoal">
              Creative Sardine
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/work"
              className="text-charcoal/80 hover:text-teal transition-colors font-medium"
            >
              Work
            </Link>
            <Link
              href="/about"
              className="text-charcoal/80 hover:text-teal transition-colors font-medium"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="bg-teal text-cream px-6 py-2 rounded-full hover:bg-blue transition-all hover:scale-105"
            >
              Get in touch
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-charcoal hover:text-teal transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-charcoal/10">
            <div className="flex flex-col gap-4">
              <Link
                href="/work"
                className="text-charcoal/80 hover:text-teal transition-colors font-medium py-2"
                onClick={() => setIsOpen(false)}
              >
                Work
              </Link>
              <Link
                href="/about"
                className="text-charcoal/80 hover:text-teal transition-colors font-medium py-2"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="bg-teal text-cream px-6 py-3 rounded-full hover:bg-blue transition-all text-center"
                onClick={() => setIsOpen(false)}
              >
                Get in touch
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
