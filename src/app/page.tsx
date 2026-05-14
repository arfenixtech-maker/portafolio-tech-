import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Products } from "@/components/sections/Products";
import { InteractiveDemos } from "@/components/sections/InteractiveDemos";
import { Solutions } from "@/components/sections/Solutions";
import { WorkProcess } from "@/components/sections/WorkProcess";
import { CtaFinal } from "@/components/sections/CtaFinal";
import { WhatsAppFloating } from "@/components/ui/WhatsAppFloating";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <Navbar />
      
      <main className="flex-1">
        <Hero />
        <Products />
        <InteractiveDemos />
        <Solutions />
        <WorkProcess />
        <CtaFinal />
      </main>

      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
