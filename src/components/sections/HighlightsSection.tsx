import { motion } from "framer-motion";
import { Bed, Clock, MapPin, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: Bed,
    title: "Luxury Rooms",
    description: "Elegantly appointed suites with premium amenities and stunning views",
  },
  {
    icon: Clock,
    title: "24/7 Service",
    description: "Round-the-clock concierge and room service at your fingertips",
  },
  {
    icon: MapPin,
    title: "Prime Location",
    description: "Situated in the heart of the city with easy access to attractions",
  },
  {
    icon: Sparkles,
    title: "Premium Amenities",
    description: "World-class spa, fine dining, and state-of-the-art fitness center",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function HighlightsSection() {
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
            Why Choose Us
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground">
            Unparalleled Excellence
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group text-center p-8 bg-card rounded-sm border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-card"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-6 group-hover:bg-primary/10 transition-colors duration-500">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
