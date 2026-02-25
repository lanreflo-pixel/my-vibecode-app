import Navigation from "@/components/pangea/Navigation";
import Hero from "@/components/pangea/Hero";
import TheProblem from "@/components/pangea/TheProblem";
import OurApproach from "@/components/pangea/OurApproach";
import InvestmentStrategy from "@/components/pangea/InvestmentStrategy";
import ImpactReturn from "@/components/pangea/ImpactReturn";
import ContactSection from "@/components/pangea/ContactSection";
import Footer from "@/components/pangea/Footer";

export default function Index() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navigation />
      <Hero />
      <TheProblem />
      <OurApproach />
      <InvestmentStrategy />
      <ImpactReturn />
      <ContactSection />
      <Footer />
    </div>
  );
}
