import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import TrustBar from "@/components/TrustBar";
import Testimonials from "@/components/Testimonials";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Apex Plumbing Services | Plumber in Manchester",
  description:
    "Trusted Manchester plumbers. Boiler servicing, emergency callouts, bathroom fitting. Gas Safe registered. Call 0161 000 0000.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <Testimonials />

      {/* Footer CTA */}
      <section className="bg-[var(--color-primary)] py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Need a plumber now?
          </h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Call us directly or send a message. We respond to all enquiries
            within the hour during business hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:01610000000"
              className="inline-flex items-center justify-center gap-2 bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-dark)] text-[#1a1a1a] font-semibold py-3.5 px-8 rounded-md min-h-[48px] transition-colors"
            >
              Call 0161 000 0000
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border-2 border-white text-white hover:bg-white/10 font-semibold py-3.5 px-8 rounded-md min-h-[48px] transition-colors"
            >
              Send an enquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
