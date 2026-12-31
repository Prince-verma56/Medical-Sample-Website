import { Benefits, Faq, FinalCta } from "@/components/landing/benefits-faq-cta";
import { Contact } from "@/components/landing/contact";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { DashboardPreview, HowItWorks } from "@/components/landing/how-and-preview";
import { Navbar } from "@/components/landing/navbar";
import { Problem, Solution } from "@/components/landing/problem-solution";
import { SmoothScroll } from "@/components/shared/smooth-scroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <DashboardPreview />
        <Benefits />
        <Faq />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
