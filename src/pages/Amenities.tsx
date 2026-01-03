import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  UtensilsCrossed, 
  Sparkles, 
  Waves, 
  Dumbbell, 
  Car, 
  Users,
  Wine,
  Wifi,
  Clock,
  Shirt
} from "lucide-react";
import restaurantImg from "@/assets/restaurant.jpg";
import spaImg from "@/assets/spa.jpg";
import poolImg from "@/assets/pool.jpg";

const mainAmenities = [
  {
    icon: UtensilsCrossed,
    name: "Fine Dining",
    description: "Experience culinary excellence at our signature restaurant, where world-renowned chefs craft unforgettable gastronomic journeys using the finest local and international ingredients.",
    image: restaurantImg,
    features: ["Michelin-starred cuisine", "Private dining rooms", "Wine cellar tours", "Chef's table experience"],
  },
  {
    icon: Sparkles,
    name: "Spa & Wellness",
    description: "Rejuvenate your body and soul at our award-winning spa. Our holistic treatments and therapies are designed to restore balance and promote deep relaxation.",
    image: spaImg,
    features: ["Signature massages", "Facial treatments", "Couples rituals", "Meditation sessions"],
  },
  {
    icon: Waves,
    name: "Infinity Pool",
    description: "Immerse yourself in luxury at our stunning infinity pool, offering breathtaking views of the horizon. Enjoy poolside service and private cabanas.",
    image: poolImg,
    features: ["Heated pool", "Poolside bar", "Private cabanas", "Sunset views"],
  },
];

const additionalAmenities = [
  { icon: Dumbbell, name: "Fitness Center", description: "State-of-the-art equipment and personal trainers" },
  { icon: Wine, name: "Lounge Bar", description: "Craft cocktails and premium spirits in an elegant setting" },
  { icon: Car, name: "Valet Parking", description: "Complimentary valet service for all guests" },
  { icon: Users, name: "Conference Center", description: "Modern meeting spaces with full AV support" },
  { icon: Wifi, name: "High-Speed WiFi", description: "Complimentary throughout the property" },
  { icon: Clock, name: "24/7 Concierge", description: "Round-the-clock assistance for all your needs" },
  { icon: Shirt, name: "Laundry Service", description: "Same-day dry cleaning and pressing" },
  { icon: Car, name: "Airport Transfer", description: "Luxury vehicle transfers available" },
];

const AmenitiesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-32">
        {/* Hero */}
        <section className="container mx-auto px-4 pb-16 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-primary text-xs tracking-[0.3em] uppercase mb-4 block">
              Experiences
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Amenities & Services
            </h1>
            <p className="text-muted-foreground text-lg">
              Discover a world of extraordinary experiences designed to elevate every moment of your stay.
            </p>
          </motion.div>
        </section>

        {/* Main Amenities */}
        <section className="pb-20 lg:pb-32">
          {mainAmenities.map((amenity, index) => (
            <motion.div
              key={amenity.name}
              id={amenity.name.toLowerCase().replace(/\s+/g, '')}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`py-16 lg:py-24 ${index % 2 === 1 ? 'bg-charcoal-light' : 'bg-background'}`}
            >
              <div className="container mx-auto px-4">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center`}>
                  {/* Image */}
                  <div className={`relative overflow-hidden rounded-sm ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                      src={amenity.image}
                      alt={amenity.name}
                      className="w-full aspect-[4/3] object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-6">
                      <amenity.icon className="w-7 h-7 text-primary" />
                    </div>
                    
                    <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
                      {amenity.name}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-8">
                      {amenity.description}
                    </p>

                    <ul className="grid grid-cols-2 gap-3">
                      {amenity.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </section>

        {/* Additional Amenities */}
        <section className="py-20 lg:py-32 bg-charcoal-light">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="text-primary text-xs tracking-[0.3em] uppercase mb-4 block">
                More to Explore
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground">
                Additional Services
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {additionalAmenities.map((amenity, index) => (
                <motion.div
                  key={amenity.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-6 bg-card rounded-sm border border-border hover:border-primary/30 transition-colors"
                >
                  <amenity.icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-display text-lg text-foreground mb-2">{amenity.name}</h3>
                  <p className="text-muted-foreground text-sm">{amenity.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AmenitiesPage;
