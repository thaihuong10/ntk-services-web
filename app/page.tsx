import Header from "@/components/Header";
import HeroModern from "@/components/HeroModern";
import ServicesGrid from "@/components/ServicesGrid";
import FAQ from "@/components/FAQ";
import Feedback from "@/components/Feedback";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <HeroModern />
      <ServicesGrid />
      <FAQ />
      <Feedback />
      <Footer />
    </main>
  );
}
