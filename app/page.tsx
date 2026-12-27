import Header from "./components/Header";
import Hero from "./components/Hero";
import WhatIsRgs from "./components/WhatIsRgs";
import ClientTestimonial from "./components/ClientTestimonial";
import GrowthFramework from "./components/GrowthFramework";
import PlatformEcosystem from "./components/PlatformEcosystem";
import PricingSection from "./components/PricingSection";
import RentStuffShowcase from "./components/RentStuffShowcase";
import QuickFitCallSection from "./components/QuickFitCallSection";
import CustomerJourney from "./components/CustomerJourney";
import RentalSpecialization from "./components/RentalSpecialization";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhatIsRgs />
        <ClientTestimonial />
        <GrowthFramework />
        <PlatformEcosystem />
        <PricingSection />
        <RentStuffShowcase />
        <QuickFitCallSection />
        <CustomerJourney />
        <RentalSpecialization />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
