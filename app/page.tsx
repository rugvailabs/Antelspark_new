import SiteNav from "@/components/site-nav";
import Hero from "@/components/hero/hero";
import Capabilities from "@/components/sections/capabilities";
import Services from "@/components/sections/services";
import WorkflowSection from "@/components/sections/workflow";
import Solutions from "@/components/sections/solutions";
import Showcase from "@/components/sections/showcase";
import Process from "@/components/sections/process";
import Floor from "@/components/sections/floor";
import Ecosystem from "@/components/sections/ecosystem";
import Industries from "@/components/sections/industries";
import Insights from "@/components/sections/insights";
import FAQ from "@/components/sections/faq";
import CTA from "@/components/sections/cta";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="top">
        {/* graphite — cinematic open */}
        <Hero />
        {/* stone — the panel closes over the machine */}
        <Capabilities />
        {/* stone — flip-plate service disciplines */}
        <Services />
        {/* graphite — pinned: the system, running */}
        <WorkflowSection />
        {/* stone — editorial offset blocks */}
        <Solutions />
        {/* graphite — oversized project frames */}
        <Showcase />
        {/* stone — horizontal engagement story */}
        <Process />
        {/* full-bleed photographic interruption */}
        <Floor />
        {/* graphite — tilted marquee band */}
        <Ecosystem />
        {/* stone — machine panels */}
        <Industries />
        {/* graphite — newspaper index */}
        <Insights />
        {/* stone — accordion index */}
        <FAQ />
        {/* orange — the interruption */}
        <CTA />
      </main>
      <Footer />
    </>
  );
}
