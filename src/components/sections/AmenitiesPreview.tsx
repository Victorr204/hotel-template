import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import restaurantImg from "@/assets/restaurant.jpg";
import spaImg from "@/assets/spa.jpg";
import poolImg from "@/assets/pool.jpg";

const amenities = [
  {
    name: "Fine Dining",
    description: "Exquisite culinary experiences with world-renowned chefs crafting unforgettable meals",
    image: restaurantImg,
  },
  {
    name: "Spa & Wellness",
    description: "A sanctuary of relaxation featuring holistic treatments and rejuvenating therapies",
    image: spaImg,
  },
  {
    name: "Infinity Pool",
    description: "Breathtaking oceanfront pool with panoramic sunset views and poolside service",
    image: poolImg,
  },
];

export function AmenitiesPreview() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-xs tracking-[0.3em] uppercase mb-4 block">
            Experiences
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            World-Class Amenities
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Indulge in extraordinary experiences designed to elevate every moment of your stay
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {amenities.map((amenity, index) => (
            <motion.div
              key={amenity.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative overflow-hidden rounded-sm aspect-[3/4]"
            >
              <img
                src={amenity.image}
                alt={amenity.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              
              <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                <h3 className="font-display text-2xl text-foreground mb-2">
                  {amenity.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0">
                  {amenity.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Button variant="luxuryOutline" size="lg" asChild>
            <Link to="/amenities">
              Discover All Amenities
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
