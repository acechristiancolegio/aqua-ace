import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ImageCarousel from "@/components/ImageCarousel";
import Branches from "@/components/Branches";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <ImageCarousel />
        <Branches />
        <Services />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
