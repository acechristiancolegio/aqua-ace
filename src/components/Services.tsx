import { Droplets, Truck, Wrench, Shield, Clock, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Droplets,
    title: "Pure Water Refill",
    description: "Premium filtered water using advanced 7-stage purification process. Safe, clean, and refreshing.",
    features: ["7-Stage Filtration", "Regular Quality Testing", "Multiple Container Sizes", "Bulk Discounts Available"]
  },
  {
    icon: Truck,
    title: "Water Delivery",
    description: "Convenient door-to-door delivery service for homes and businesses. Schedule regular deliveries or order on-demand.",
    features: ["Same-Day Delivery", "Scheduled Service", "Business Accounts", "Large Volume Orders"]
  },
  {
    icon: Wrench,
    title: "Equipment Maintenance",
    description: "Professional maintenance and servicing for water dispensers, coolers, and filtration systems.",
    features: ["Certified Technicians", "Regular Maintenance", "Emergency Repairs", "Equipment Upgrades"]
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Rigorous testing and quality control measures ensure every drop meets the highest standards.",
    features: ["Daily Testing", "Certified Lab Results", "Health Department Approved", "ISO Compliance"]
  },
  {
    icon: Clock,
    title: "Express Service",
    description: "Fast and efficient service for busy customers. Quick refills and minimal wait times.",
    features: ["Fast Processing", "Priority Lanes", "Mobile App Ordering", "Loyalty Rewards"]
  },
  {
    icon: Star,
    title: "Premium Packages",
    description: "Comprehensive water solutions for businesses and large families with special pricing and perks.",
    features: ["Custom Packages", "Volume Discounts", "Dedicated Support", "Priority Service"]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gradient-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive water solutions designed to meet all your hydration needs. 
            From premium refills to convenient delivery and professional maintenance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="hover-lift bg-card/80 backdrop-blur-sm border-border/50 shadow-soft"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-primary">{service.title}</h3>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-primary mb-3">Key Features:</h4>
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-primary rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
              We understand that every customer has unique needs. Let us create a 
              personalized water service package that perfectly fits your requirements.
            </p>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-accent bg-white text-primary hover:bg-white/90 px-8 py-3 rounded-xl font-semibold text-lg transition-all duration-300"
            >
              Contact Us Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;