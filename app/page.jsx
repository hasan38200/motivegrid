import InkFilter from "@/components/InkFilter";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Platforms from "@/components/Platforms";
import WhoWeGrow from "@/components/WhoWeGrow";
import Difference from "@/components/Difference";
import Services from "@/components/Services";
import Calculator from "@/components/Calculator";
import Offer from "@/components/Offer";
import Process from "@/components/Process";
import Team from "@/components/Team";
import FitCheck from "@/components/FitCheck";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import ModelProvider from "@/components/ModelProvider";

export default function Page() {
  return (
    <ModelProvider>
      <div style={{ fontFamily: "Inter, sans-serif", color: "#0A1F14", background: "#FFFFFF" }}>
        <InkFilter />
        <Header />
        <Hero />
        <Platforms />
        <WhoWeGrow />
        <Difference />
        <Services />
        <Calculator />
        <Offer />
        <Process />
        <Team />
        <FitCheck />
        <Faq />
        <FinalCta />
        <Footer />
      </div>
    </ModelProvider>
  );
}
