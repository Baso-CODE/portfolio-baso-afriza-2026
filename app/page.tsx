import About from "@/components/about";
import Brands from "@/components/brands";
import Contact from "@/components/contact";
import Hero from "@/components/hero";
import Portofolio from "@/components/portofolio";
import Services from "@/components/services";
import Skills from "@/components/skills";
import Testimonials from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Brands />
      <About />
      <Skills />
      <Portofolio />
      <Services />
      <Testimonials />
      <Contact />
    </>
  );
}
