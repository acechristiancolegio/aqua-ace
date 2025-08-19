import { MapPin, Clock, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const branches = [
  {
    name: "Downtown Central",
    address: "123 Main Street, Business District",
    phone: "(555) 123-4567",
    hours: "6:00 AM - 10:00 PM",
    features: ["24/7 Access", "Large Capacity", "Premium Filters"]
  },
  {
    name: "Riverside Plaza",
    address: "456 River Avenue, Riverside Mall",
    phone: "(555) 234-5678",
    hours: "7:00 AM - 9:00 PM",
    features: ["Mall Location", "Easy Parking", "Family Friendly"]
  },
  {
    name: "Westside Community",
    address: "789 West Boulevard, Community Center",
    phone: "(555) 345-6789",
    hours: "6:30 AM - 9:30 PM",
    features: ["Community Hub", "Bulk Discounts", "Local Favorite"]
  },
  {
    name: "Tech Valley",
    address: "321 Innovation Drive, Tech Park",
    phone: "(555) 456-7890",
    hours: "6:00 AM - 11:00 PM",
    features: ["Tech District", "Express Service", "Mobile App"]
  },
  {
    name: "Green Hills",
    address: "654 Hillside Road, Residential Area",
    phone: "(555) 567-8901",
    hours: "7:00 AM - 8:00 PM",
    features: ["Quiet Location", "Family Owned", "Personal Service"]
  },
  {
    name: "Harbor Point",
    address: "987 Coastal Highway, Harbor District",
    phone: "(555) 678-9012",
    hours: "5:30 AM - 10:30 PM",
    features: ["Scenic Location", "Fresh Sea Air", "Tourist Friendly"]
  }
];

const Branches = () => {
  return (
    <section id="branches" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Our Locations
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Find the AquaPure water station nearest to you. All locations feature 
            state-of-the-art equipment and convenient operating hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {branches.map((branch, index) => (
            <Card 
              key={index} 
              className="hover-lift card-gradient border-border/50 shadow-soft"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-primary mb-2">{branch.name}</h3>
                  <div className="flex items-start gap-2 text-muted-foreground mb-2">
                    <MapPin className="w-4 h-4 mt-1 text-accent flex-shrink-0" />
                    <span className="text-sm">{branch.address}</span>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-accent" />
                    <span className="text-muted-foreground">{branch.hours}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-accent" />
                    <span className="text-muted-foreground">{branch.phone}</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-primary mb-2">Features:</h4>
                  <div className="flex flex-wrap gap-1">
                    {branch.features.map((feature, featureIndex) => (
                      <span
                        key={featureIndex}
                        className="inline-block bg-accent/10 text-accent text-xs px-2 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Can't find a location near you? We're expanding!
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary px-6 py-3 rounded-lg font-medium transition-all duration-300"
          >
            Request New Location
          </button>
        </div>
      </div>
    </section>
  );
};

export default Branches;