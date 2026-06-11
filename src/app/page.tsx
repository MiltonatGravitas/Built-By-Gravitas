import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WorkStack from "@/components/WorkStack";
import PricingTiers from "@/components/PricingTiers";
import OngoingSupport from "@/components/OngoingSupport";
import Process from "@/components/Process";
import AddOns from "@/components/AddOns";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WorkStack />
        <PricingTiers />
        <OngoingSupport />
        <Process />
        <AddOns />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
