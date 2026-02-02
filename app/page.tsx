import Image from "next/image";
import Navber from "@/components/Navbar";
import HeroSection from "@/components/hero-section";
import AboutInstitution from "@/components/about";
import AcademicPrograms from "@/components/academic-programs";
export default function Home() {
  return (
    <div className=" ">
      <Navber />
      <HeroSection />
      <AboutInstitution />
      <AcademicPrograms />
    </div>
  );
}
