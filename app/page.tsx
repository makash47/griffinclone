import { AsciiMatrix } from "@/components/home/AsciiMatrix";
import BadgeText from "@/components/home/BadgeText";
import BuiltForSpeed from "@/components/home/BuiltForSpeed";
import EvolutionSection from "@/components/home/evolutionsection/EvolutionSection";
import Hero from "@/components/home/Hero";
import OurProductsSection from "@/components/home/OurProductsSection";
import StartCodingSection from "@/components/home/StartCodingSection";
import StoriesSection from "@/components/home/StoriesSection";
import { TrustedCompanies } from "@/components/home/trustedsection/TrustedCompanies";
import UseCaseSection from "@/components/home/usecasesection/UseCaseSection";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function Home() {
  return (
    <>
    <div className="min-h-[2000px]">
   <Header/>
   <Hero/>
   <BadgeText/>
   <AsciiMatrix/>
   <TrustedCompanies/>
   <EvolutionSection/>
   <UseCaseSection/>
   <OurProductsSection/>
   <StoriesSection/>
   <StartCodingSection/>
   <BuiltForSpeed/>
   <Footer/>
   </div>
   </>
  );
}





