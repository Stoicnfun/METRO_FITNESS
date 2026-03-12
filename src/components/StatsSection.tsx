import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 5000, suffix: "+", label: "Members Trained" },
  { value: 7, suffix: "+", label: "Years of Excellence" },
  { value: 4.8, suffix: "★", label: "Google Rating", isDecimal: true },
  { value: 15, suffix: "+", label: "Programs Offered" },
];

const Counter = ({ target, suffix, isDecimal }: { target: number; suffix: string; isDecimal?: boolean }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target, isDecimal]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-5xl md:text-6xl text-primary neon-text">
        {isDecimal ? count.toFixed(1) : count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-muted-foreground mt-2 text-sm uppercase tracking-wider">{/* label rendered outside */}</div>
    </div>
  );
};

const StatsSection = () => {
  return (
    <section className="relative py-16 gradient-mesh">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <Counter target={s.value} suffix={s.suffix} isDecimal={s.isDecimal} />
              <p className="text-muted-foreground mt-2 text-sm uppercase tracking-wider font-medium">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
