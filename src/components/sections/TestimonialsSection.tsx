import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Alexandra Chen",
    role: "Business Executive",
    content: "An extraordinary experience from start to finish. The attention to detail and personalized service exceeded all expectations. This is luxury hospitality at its finest.",
    rating: 5,
  },
  {
    name: "Marcus Williams",
    role: "Travel Blogger",
    content: "I've stayed at countless hotels worldwide, but Aurum stands in a league of its own. The perfect blend of elegance, comfort, and impeccable service.",
    rating: 5,
  },
  {
    name: "Sofia & David Laurent",
    role: "Honeymooners",
    content: "Our honeymoon was magical thanks to Aurum. The Presidential Suite was breathtaking, and the staff made us feel like royalty throughout our stay.",
    rating: 5,
  },
];

export function TestimonialsSection() {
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
            Testimonials
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground">
            Guest Experiences
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-card p-8 rounded-sm border border-border relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/20" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-foreground/90 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              
              <div>
                <p className="font-display text-foreground">{testimonial.name}</p>
                <p className="text-muted-foreground text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
