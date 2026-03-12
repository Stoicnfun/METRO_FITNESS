import { motion } from "framer-motion";
import { Lock, ShowerHead, Bike, BatteryCharging, Snowflake } from "lucide-react";

const facilities = [
  { icon: Lock, title: "Locker Facility", desc: "Secure personal lockers for all members." },
  { icon: ShowerHead, title: "Shower Facility", desc: "Clean showers available post-workout." },
  { icon: Bike, title: "Cycling Room", desc: "Dedicated indoor cycling studio." },
  { icon: BatteryCharging, title: "Mobile Charging", desc: "Charging points throughout the gym." },
  { icon: Snowflake, title: "AC Workout Areas", desc: "Fully air-conditioned training zones." },
];

const FacilitiesSection = () => {
  return (
    <section id="facilities" className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Facilities</span>
          <h2 className="font-display text-4xl md:text-6xl text-foreground mt-2">
            EVERYTHING YOU NEED
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {facilities.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center hover:border-primary/40 transition-all group"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon size={28} className="text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;
