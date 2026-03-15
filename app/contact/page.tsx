"use client";

import { Metadata } from "next";
import { useState } from "react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      console.log("Form data:", formData);
      setStatus("success");
      setFormData({ name: "", email: "", company: "", message: "" });
    }, 1000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-teal/10 to-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 rounded-full bg-teal/20 flex items-center justify-center">
              <span className="text-5xl">✉️</span>
            </div>
          </div>
          <h1 className="font-serif font-bold text-5xl sm:text-6xl text-charcoal mb-6">
            Let's talk
          </h1>
          <p className="text-xl sm:text-2xl text-charcoal/70 max-w-2xl mx-auto">
            Got a messy problem that needs untangling? We'd love to hear about
            it.
          </p>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact info */}
            <div>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal mb-6">
                Get in touch
              </h2>
              <div className="space-y-6 mb-8">
                <p className="text-lg text-charcoal/80 leading-relaxed">
                  Whether you're launching a new product, need help making sense
                  of complex data, or just want to chat about a potential
                  project—we're here for it.
                </p>
                <p className="text-lg text-charcoal/80 leading-relaxed">
                  We typically respond within 24 hours (often sooner).
                </p>
              </div>

              {/* Contact methods */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">📧</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Email</h3>
                    <a
                      href="mailto:hello@creativesardine.com"
                      className="text-teal hover:text-blue transition-colors"
                    >
                      hello@creativesardine.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">📅</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">
                      Schedule a call
                    </h3>
                    <p className="text-charcoal/70 text-sm">
                      Prefer to talk? We can set up a quick intro call.
                    </p>
                    <a
                      href="#"
                      className="text-teal hover:text-blue transition-colors text-sm"
                    >
                      Book a time
                    </a>
                  </div>
                </div>
              </div>

              {/* Office hours */}
              <div className="mt-12 p-6 bg-white rounded-2xl border border-charcoal/10">
                <h3 className="font-serif font-bold text-xl text-charcoal mb-3">
                  Office hours
                </h3>
                <p className="text-charcoal/70 text-sm">
                  Monday - Friday: 9am - 6pm EST
                  <br />
                  We're a remote team spread across North America
                </p>
              </div>
            </div>

            {/* Contact form */}
            <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-lg">
              <h3 className="font-serif font-bold text-2xl text-charcoal mb-6">
                Send us a message
              </h3>

              {status === "success" ? (
                <div className="p-6 bg-teal/10 border border-teal/20 rounded-lg text-center">
                  <div className="text-5xl mb-4">🎉</div>
                  <h4 className="font-serif font-bold text-xl text-charcoal mb-2">
                    Thanks for reaching out!
                  </h4>
                  <p className="text-charcoal/70">
                    We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-4 text-teal hover:text-blue font-medium"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-charcoal mb-2"
                    >
                      Your name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-charcoal/20 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all"
                      placeholder="Alex Rivera"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-charcoal mb-2"
                    >
                      Email address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-charcoal/20 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all"
                      placeholder="alex@company.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block text-sm font-medium text-charcoal mb-2"
                    >
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-charcoal/20 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all"
                      placeholder="Acme Inc"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-charcoal mb-2"
                    >
                      Tell us about your project *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-charcoal/20 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all resize-none"
                      placeholder="We're looking for help with..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full bg-teal text-cream px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {status === "submitting" ? "Sending..." : "Send message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ or additional info */}
      <section className="py-16 bg-gradient-to-b from-cream to-teal/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif font-bold text-3xl text-charcoal mb-8 text-center">
            What to expect
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="font-semibold text-charcoal mb-2">Quick response</h3>
              <p className="text-sm text-charcoal/70">
                We'll get back to you within 24 hours
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">☕</div>
              <h3 className="font-semibold text-charcoal mb-2">Intro call</h3>
              <p className="text-sm text-charcoal/70">
                We'll set up a casual chat to learn more
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🚀</div>
              <h3 className="font-semibold text-charcoal mb-2">Proposal</h3>
              <p className="text-sm text-charcoal/70">
                If it's a good fit, we'll send a tailored proposal
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
