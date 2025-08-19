import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Maria Rodriguez",
    role: "Restaurant Owner",
    content: "AquaPure has been our water supplier for over 3 years. The quality is consistently excellent, and their delivery service is always reliable. Our customers notice the difference in taste!",
    rating: 5,
    location: "Downtown Central"
  },
  {
    name: "David Chen",
    role: "Office Manager",
    content: "The maintenance service for our office water coolers is outstanding. Their technicians are professional and always arrive on time. We haven't had any issues since switching to AquaPure.",
    rating: 5,
    location: "Tech Valley"
  },
  {
    name: "Sarah Johnson",
    role: "Family Mother",
    content: "I love the convenience of their delivery service. My kids drink more water now that it tastes so clean and fresh. The pricing is also very reasonable for families.",
    rating: 5,
    location: "Green Hills"
  },
  {
    name: "Michael Torres",
    role: "Gym Owner",
    content: "Our members appreciate the quality of water we offer, thanks to AquaPure. The bulk pricing for our gym has helped us manage costs while providing premium service.",
    rating: 5,
    location: "Riverside Plaza"
  },
  {
    name: "Emily Watson",
    role: "Coffee Shop Owner",
    content: "The water quality directly impacts our coffee taste. AquaPure's filtration system gives us the pure water we need for the perfect brew. Highly recommended!",
    rating: 5,
    location: "Harbor Point"
  },
  {
    name: "James Kim",
    role: "Hotel Manager",
    content: "Professional service and reliable supply for our hotel. Our guests consistently compliment the water quality in their rooms. AquaPure delivers excellence every time.",
    rating: 5,
    location: "Westside Community"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerPage(3);
      } else if (window.innerWidth >= 768) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      const maxIndex = Math.ceil(testimonials.length / itemsPerPage) - 1;
      return prev >= maxIndex ? 0 : prev + 1;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => {
      const maxIndex = Math.ceil(testimonials.length / itemsPerPage) - 1;
      return prev <= 0 ? maxIndex : prev - 1;
    });
  };

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [itemsPerPage]);

  const visibleTestimonials = testimonials.slice(
    currentIndex * itemsPerPage,
    (currentIndex + 1) * itemsPerPage
  );

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            What Our Customers Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers 
            have to say about AquaPure's water quality and service.
          </p>
        </div>

        <div className="relative">
          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]">
            {visibleTestimonials.map((testimonial, index) => (
              <Card 
                key={`${currentIndex}-${index}`} 
                className="hover-lift card-gradient border-border/50 shadow-soft animate-fade-in"
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>

                  <div className="relative mb-6">
                    <Quote className="w-8 h-8 text-accent/20 absolute -top-2 -left-2" />
                    <p className="text-muted-foreground italic leading-relaxed pl-6">
                      "{testimonial.content}"
                    </p>
                  </div>

                  <div className="border-t border-border pt-4">
                    <h4 className="font-semibold text-primary">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    <p className="text-xs text-accent mt-1">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white shadow-medium hover:shadow-strong rounded-full p-3 transition-all duration-300 group"
          >
            <ChevronLeft className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white shadow-medium hover:shadow-strong rounded-full p-3 transition-all duration-300 group"
          >
            <ChevronRight className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: Math.ceil(testimonials.length / itemsPerPage) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-accent scale-125' 
                  : 'bg-border hover:bg-accent/50'
              }`}
            ></button>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-primary mb-4">
            Join Thousands of Satisfied Customers
          </h3>
          <p className="text-muted-foreground mb-6">
            Experience the AquaPure difference for yourself
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary px-8 py-3 rounded-xl font-semibold text-lg transition-all duration-300"
          >
            Start Your Service Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;