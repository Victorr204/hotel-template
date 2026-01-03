import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Wifi, Tv, Wind, Coffee, Bath, Users, Mountain } from "lucide-react";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomExecutive from "@/assets/room-executive.jpg";
import roomPresidential from "@/assets/room-presidential.jpg";

const rooms = [
  {
    name: "Deluxe Room",
    description: "Spacious and elegantly appointed, our Deluxe Rooms offer the perfect blend of comfort and sophistication. Wake up to stunning city views and enjoy premium amenities designed for the discerning traveler.",
    price: 299,
    size: "45 sqm",
    occupancy: "2 Guests",
    view: "City View",
    image: roomDeluxe,
    amenities: ["Free WiFi", "Smart TV", "Climate Control", "Mini Bar", "Marble Bathroom", "24/7 Room Service"],
  },
  {
    name: "Executive Suite",
    description: "Experience elevated luxury in our Executive Suites. Featuring a separate living area with panoramic windows, premium furnishings, and an array of exclusive amenities for the ultimate comfort.",
    price: 499,
    size: "75 sqm",
    occupancy: "2-3 Guests",
    view: "Panoramic View",
    image: roomExecutive,
    amenities: ["Free WiFi", "Smart TV", "Climate Control", "Full Bar", "Jacuzzi", "Butler Service"],
  },
  {
    name: "Presidential Suite",
    description: "The pinnacle of opulence. Our Presidential Suite offers unmatched luxury with expansive living spaces, private dining area, and exclusive access to our VIP lounge. A residence fit for royalty.",
    price: 999,
    size: "150 sqm",
    occupancy: "4 Guests",
    view: "Ocean & City View",
    image: roomPresidential,
    amenities: ["Free WiFi", "Smart TV", "Climate Control", "Private Chef", "Private Pool", "24/7 Butler"],
  },
];

const RoomsPage = () => {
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
              Accommodations
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Rooms & Suites
            </h1>
            <p className="text-muted-foreground text-lg">
              Discover our collection of exquisitely designed rooms and suites, 
              each offering a unique experience of luxury and comfort.
            </p>
          </motion.div>
        </section>

        {/* Rooms */}
        <section className="pb-20 lg:pb-32">
          {rooms.map((room, index) => (
            <motion.div
              key={room.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`py-16 lg:py-24 ${index % 2 === 1 ? 'bg-charcoal-light' : 'bg-background'}`}
            >
              <div className="container mx-auto px-4">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Image */}
                  <div className={`relative overflow-hidden rounded-sm ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                      src={room.image}
                      alt={room.name}
                      className="w-full aspect-[4/3] object-cover"
                    />
                    <div className="absolute top-6 left-6 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                      <span className="text-primary font-semibold">From ${room.price}</span>
                      <span className="text-muted-foreground text-sm"> / night</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
                      {room.name}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {room.description}
                    </p>

                    {/* Quick Info */}
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mountain className="w-4 h-4 text-primary" />
                        {room.size}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="w-4 h-4 text-primary" />
                        {room.occupancy}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Bath className="w-4 h-4 text-primary" />
                        {room.view}
                      </div>
                    </div>

                    {/* Amenities */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {room.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-sm"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <Button variant="luxury" size="lg" asChild>
                      <Link to="/booking">
                        Book This Room
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default RoomsPage;
