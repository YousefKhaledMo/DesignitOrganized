import Navigation from "@/components/Navigation";
import Hero from "@/sections/Hero";
import HowItWorks from "@/sections/HowItWorks";
import WorkShowcase from "@/sections/WorkShowcase";
import Testimonials from "@/sections/Testimonials";
import InquiryForm from "@/sections/InquiryForm";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content">
        <Hero />
        <HowItWorks />
        <WorkShowcase />
        <Testimonials />
        <InquiryForm />
      </main>
      <Footer />
    </div>
  );
}
