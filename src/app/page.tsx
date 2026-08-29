import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer/Footer";

import { Hero } from "@/components/sections/Hero/Hero";
import { Services } from "@/components/sections/Services/Services";
import { CreativeShowcase } from "@/components/sections/CreativeShowcase/CreativeShowcase";
import { Growth } from "@/components/sections/Growth/Growth";
import { Process } from "@/components/sections/Process/Process";
import { About } from "@/components/sections/About/About";
import { Contact } from "@/components/sections/Contact/Contact";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        

        <Services />
        

        <CreativeShowcase />
        

        <Growth />
        

        <Process />
 
        
        <About />

        
        <Contact />

        
      </main>

      <Footer />
      
    </>
  );
}