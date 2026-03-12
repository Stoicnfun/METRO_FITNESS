import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const reviews = [
  {
    name: "Amit Deshmukh",
    text: "Best gym in Narhe! The trainers are incredibly knowledgeable and supportive. Equipment is always clean and well-maintained. Highly recommended!",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    text: "I've been going to Metro Fitness for 2 years now. The Zumba and yoga classes are amazing. The AC workout areas make a huge difference. Love this place!",
    rating: 5,
  },
  {
    name: "Rohit Jadhav",
    text: "Excellent equipment variety and very friendly atmosphere. The personal training program helped me lose 15 kgs in 4 months. Thank you Metro Fitness!",
    rating: 5,
  },
  {
    name: "Neha Patil",
    text: "Clean, well-organized, and affordable. The trainers pay attention to your form and diet. One of the best fitness centers in Pune for sure.",
    rating: 5,
  },
  {
    name: "Vishal Kulkarni",
    text: "Great CrossFit sessions! The community here pushes you to be your best. Lockers, showers, AC — everything is top-notch. 4.8 stars well deserved!",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent((c) => (c === 0 ? reviews.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === reviews.length - 1 ? 0 : c + 1));

  return (
    <section id="testimonials" className="section-padding gradient-mesh">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Testimonials</span>
          <h2 className="font-display text-4xl md:text-6xl text-foreground mt-2">
            WHAT MEMBERS SAY
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-2xl p-8 md:p-12"
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: reviews[current].rating }).map((_, i) => (
                  <Star key={i} size={20} className="text-primary fill-primary" />
                ))}
              </div>
              <p className="text-foreground text-lg md:text-xl leading-relaxed mb-8 italic">
                "{reviews[current].text}"
              </p>
              <p className="font-display text-xl text-primary">{reviews[current].name}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition"
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition"
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
