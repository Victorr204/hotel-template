import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import lobbyImg from "@/assets/lobby.jpg";
import restaurantImg from "@/assets/restaurant.jpg";

const AboutPage = () => {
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
              Our Story
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              About Aurum
            </h1>
            <p className="text-muted-foreground text-lg">
              A legacy of excellence, a promise of extraordinary experiences.
            </p>
          </motion.div>
        </section>

        {/* Story Section */}
        <section className="pb-20 lg:pb-32">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <img
                  src={lobbyImg}
                  alt="Aurum Hotel Lobby"
                  className="w-full aspect-[4/3] object-cover rounded-sm"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary p-6 rounded-sm hidden lg:block">
                  <span className="font-display text-4xl text-primary-foreground">25+</span>
                  <p className="text-primary-foreground/80 text-sm">Years of Excellence</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-primary text-xs tracking-[0.3em] uppercase mb-4 block">
                  Heritage
                </span>
                <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
                  A Legacy of Luxury
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Since 1999, Aurum Hotel & Resort has stood as a beacon of refined hospitality, 
                    welcoming discerning travelers from around the globe to experience the pinnacle 
                    of luxury accommodation.
                  </p>
                  <p>
                    Our name, derived from the Latin word for gold, reflects our commitment to 
                    providing a golden standard of service. Every detail, from the thread count 
                    of our linens to the curvature of our furniture, has been meticulously considered.
                  </p>
                  <p>
                    We believe that true luxury lies not just in opulent surroundings, but in the 
                    warmth of genuine hospitality. Our team of dedicated professionals anticipates 
                    your every need, ensuring your stay exceeds expectations.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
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
                Our Philosophy
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground">
                What We Stand For
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Excellence",
                  description: "We pursue perfection in every detail, from the moment you arrive until your departure.",
                },
                {
                  title: "Authenticity",
                  description: "Genuine warmth and personalized attention define every interaction with our guests.",
                },
                {
                  title: "Innovation",
                  description: "We blend timeless elegance with modern sophistication for a truly unique experience.",
                },
              ].map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="text-center p-8 bg-card rounded-sm border border-border"
                >
                  <h3 className="font-display text-2xl text-foreground mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="lg:order-2"
              >
                <img
                  src={restaurantImg}
                  alt="Fine Dining at Aurum"
                  className="w-full aspect-[4/3] object-cover rounded-sm"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="lg:order-1"
              >
                <span className="text-primary text-xs tracking-[0.3em] uppercase mb-4 block">
                  The Experience
                </span>
                <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
                  Every Moment Matters
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    At Aurum, we understand that luxury is personal. Whether you're here for 
                    business or leisure, we craft experiences tailored to your unique preferences.
                  </p>
                  <p>
                    From our award-winning restaurants to our serene spa, from our meticulously 
                    appointed rooms to our attentive concierge service, every touchpoint has been 
                    designed to delight.
                  </p>
                  <p>
                    We invite you to discover why generations of guests return to Aurum time 
                    and again, creating memories that last a lifetime.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
