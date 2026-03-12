import { motion } from "framer-motion";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";

const trainers = [
  { name: "Rahul Patil", role: "Head Trainer & CrossFit Coach", img: trainer1 },
  { name: "Sneha Kulkarni", role: "Yoga & Zumba Instructor", img: trainer2 },
];

const TrainersSection = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Our Team</span>
          <h2 className="font-display text-4xl md:text-6xl text-foreground mt-2">
            EXPERT TRAINERS
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {trainers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group"
            >
              <div className="rounded-2xl overflow-hidden mb-4 border border-border group-hover:border-primary/40 transition-all">
                <img src={t.img} alt={t.name} className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="font-display text-2xl text-foreground">{t.name}</h3>
              <p className="text-primary text-sm font-medium">{t.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainersSection;
