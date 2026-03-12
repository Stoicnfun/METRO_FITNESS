import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import gymInterior from "@/assets/gym-interior.jpg";

const highlights = [
  "State-of-the-art equipment & machines",
  "Certified & experienced trainers",
  "Clean, sanitized environment daily",
  "Air-conditioned workout areas",
  "Supportive fitness community",
  "Flexible timing: 6 AM – 10 PM",
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden neon-border">
              <img src={gymInterior} alt="Metro Fitness interior" className="w-full h-[400px] md:h-[500px] object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 glass-card rounded-xl p-4 md:p-6">
              <div className="font-display text-4xl text-primary">2018</div>
              <div className="text-muted-foreground text-sm">Est. Narhe, Pune</div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">About Us</span>
            <h2 className="font-display text-4xl md:text-6xl text-foreground mt-2 mb-6">
              MORE THAN JUST A GYM
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Metro Fitness was founded in 2018 with a simple mission: make premium fitness accessible to everyone in Narhe, Pune. With world-class equipment, expert trainers, and a welcoming community, we've helped over 5,000 members transform their lives. Whether you're a beginner or an athlete, Metro Fitness is your home for results.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {highlights.map((h) => (
                <div key={h} className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{h}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
