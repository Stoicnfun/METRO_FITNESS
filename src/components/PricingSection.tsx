import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Monthly",
    price: "₹1,500",
    period: "/month",
    features: ["Full gym access", "Locker facility", "AC workout areas", "Basic guidance"],
    popular: false,
  },
  {
    name: "Quarterly",
    price: "₹3,999",
    period: "/3 months",
    features: ["Full gym access", "All facilities", "Group classes included", "Diet consultation", "Body assessment"],
    popular: true,
  },
  {
    name: "Annual",
    price: "₹12,999",
    period: "/year",
    features: ["Full gym access", "All facilities", "All group classes", "Personal training sessions", "Diet plan", "Priority support"],
    popular: false,
  },
  {
    name: "Couple Plan",
    price: "₹22,999",
    period: "/year (2 members)",
    features: ["Full gym access for 2", "All facilities", "All group classes", "Shared PT sessions", "Diet plans for both"],
    popular: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="section-padding gradient-mesh">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Membership</span>
          <h2 className="font-display text-4xl md:text-6xl text-foreground mt-2">
            CHOOSE YOUR PLAN
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative glass-card rounded-2xl p-6 flex flex-col ${
                p.popular ? "border-primary/60 neon-border" : ""
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center gap-1">
                  <Star size={12} /> MOST POPULAR
                </div>
              )}
              <h3 className="font-display text-2xl text-foreground">{p.name}</h3>
              <div className="mt-4 mb-6">
                <span className="font-display text-5xl text-primary">{p.price}</span>
                <span className="text-muted-foreground text-sm">{p.period}</span>
              </div>
              <div className="flex-1 space-y-3 mb-6">
                {p.features.map((f) => (
                  <div key={f} className="flex items-center gap-2">
                    <Check size={16} className="text-primary flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{f}</span>
                  </div>
                ))}
              </div>
              <a
                href="#contact"
                className={`block text-center py-3 rounded-lg font-semibold transition ${
                  p.popular
                    ? "bg-primary text-primary-foreground hover:brightness-110"
                    : "border border-border text-foreground hover:border-primary/50 hover:text-primary"
                }`}
              >
                Join Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
