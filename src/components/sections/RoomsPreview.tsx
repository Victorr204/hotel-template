import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Wifi, Tv, Wind, Coffee } from "lucide-react";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomExecutive from "@/assets/room-executive.jpg";
import roomPresidential from "@/assets/room-presidential.jpg";

const rooms = [
  {
    name: "Deluxe Room",
    description: "Spacious comfort with city views and premium amenities",
    price: "From $299",
    image: roomDeluxe,
    amenities: [Wifi, Tv, Wind, Coffee],
  },
  {
    name: "Executive Suite",
    description: "Expansive living space with panoramic windows and luxury furnishings",
    price: "From $499",
    image: roomExecutive,
    amenities: [Wifi, Tv, Wind, Coffee],
  },
  {
    name: "Presidential Suite",
    description: "The pinnacle of luxury with unmatched elegance and exclusive services",
    price: "From $999",
    image: roomPresidential,
    amenities: [Wifi, Tv, Wind, Coffee],
  },
];

export function RoomsPreview() {
  return (
    <section className="py-20 lg:py-28 bg-charcoal-light">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-xs tracking-[0.3em] uppercase mb-4 block">
            Accommodations
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Rooms & Suites
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Each room is a masterpiece of design, offering a perfect blend of comfort and sophistication
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={room.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group bg-card rounded-sm overflow-hidden border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-luxury"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-display text-xl text-foreground">
                    {room.name}
                  </h3>
                  <span className="text-primary font-semibold text-sm">
                    {room.price}
                  </span>
                </div>
                
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {room.description}
                </p>
                
                <div className="flex items-center gap-3 mb-6">
                  {room.amenities.map((Icon, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                      <Icon className="w-4 h-4 text-muted-foreground" />
                    </div>
                  ))}
                </div>
                
                <Link
                  to="/rooms"
                  className="inline-flex items-center gap-2 text-primary text-sm tracking-wider uppercase group-hover:gap-3 transition-all duration-300"
                >
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </Link>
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
            <Link to="/rooms">
              View All Rooms
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
