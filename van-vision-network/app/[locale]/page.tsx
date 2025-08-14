
import Hero from "@/components/Hero";
import ValueCards from "@/components/ValueCards";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";

export default function HomePage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <Hero />
      <ValueCards />
      <CaseStudies />
      <Testimonials />
    </main>
  );
}
