import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-water-station.jpg";

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 hero-gradient"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
        <div className="fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-gradient">AcePure</span>
            <br />
            Water Stations
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
            Premium water refill services across 6 convenient locations. 
            Pure, clean, and reliable water solutions for your family and business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="btn-accent text-lg px-8 py-6 rounded-xl font-semibold"
              onClick={scrollToContact}
            >
              Get Started Today
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-6 rounded-xl font-semibold glass border-white/30 text-white hover:bg-white/10"
              onClick={() => document.getElementById('branches')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Locations
            </Button>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-16 h-16 bg-accent/20 rounded-full animate-float hidden lg:block"></div>
        <div className="absolute bottom-32 right-16 w-12 h-12 bg-white/20 rounded-full animate-float hidden lg:block" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 right-8 w-8 h-8 bg-accent/30 rounded-full animate-float hidden lg:block" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;