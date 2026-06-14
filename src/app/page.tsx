import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyActomate from "@/components/WhyActomate";
import Curriculum from "@/components/Curriculum";
import Industries from "@/components/Industries";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhyActomate />
      <Curriculum />
      <Industries />
      <Testimonials />
      <ContactForm />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
