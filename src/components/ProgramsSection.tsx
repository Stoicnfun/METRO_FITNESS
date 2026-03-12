import { motion } from "framer-motion";
import { Dumbbell, Flame, Music, Wind, Sunrise, UserCheck, Users } from "lucide-react";

const programs = [
  { icon: Dumbbell, title: "Gym Training", desc: "Full access to premium weights, machines, and cardio equipment for every fitness level." },
  { icon: Flame, title: "CrossFit", desc: "High-intensity functional training that builds strength, endurance, and mental toughness." },
  { icon: Music, title: "Zumba Classes", desc: "Dance your way to fitness with energetic Zumba sessions set to vibrant music." },
  { icon: Wind, title: "Aerobics", desc: "Cardio-focused group classes designed to boost stamina and burn calories effectively." },
  { icon: Sunrise, title: "Yoga", desc: "Balance mind and body with guided yoga sessions for flexibility and inner peace." },
  { icon: UserCheck, title: "Personal Training", desc: "One-on-one customized training plans with certified coaches for maximum results." },
  { icon: Users, title: "Group Cross Training", desc: "Team-based workouts that push limits through camaraderie and competitive spirit." },
];

const ProgramsSection = () => {
  return (
    <section id="programs" className="section-padding gradient-mesh">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Our Programs</span>
          <h2 className="font-display text-4xl md:text-6xl text-foreground mt-2">
            TRAIN YOUR WAY
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {programs.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group glass-card rounded-2xl p-6 hover:border-primary/40 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <p.icon size={28} className="text-primary" />
              </div>
              <h3 className="font-display text-2xl text-foreground mb-2">{p.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
