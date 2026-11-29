import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Solutions from "@/components/Solutions";
import Specialties from "@/components/Specialties";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030d0a] text-white">
      <Navbar />
      <Hero />
      <Stats />
      <Solutions />
      <Specialties />
      <CTA />
      <Footer />
    </main>
  );
}
