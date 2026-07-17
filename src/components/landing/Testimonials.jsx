import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS, IMAGES } from "@/lib/constants";

const GRADIENTS_BAR = [
  "from-brand to-brand-dark",
  "from-emerald to-emerald/70",
  "from-amber-400 to-brand",
  "from-brand-light to-brand",
  "from-emerald/80 to-emerald",
  "from-brand to-amber-400",
  "from-brand-dark to-brand-light",
  "from-emerald to-brand",
  "from-amber-500 to-brand-dark",
  "from-brand-light to-emerald",
  "from-brand to-emerald/80",
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-neutral-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            Testimonials
          </p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground">
            Loved by diners and restaurateurs
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Join thousands of happy foodies and restaurant owners growing with
            DealDine.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              className="group relative bg-white rounded-2xl p-6 border border-neutral-100 hover:border-brand/20 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
            >
              {/* Gradient accent bar */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${GRADIENTS_BAR[i % GRADIENTS_BAR.length]} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              {/* Quote icon */}
              <div className="absolute top-5 right-5 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-16 h-16 text-brand" fill="currentColor" />
              </div>

              {/* Rating */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground leading-relaxed text-sm mb-6 relative z-10">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-neutral-100 mt-auto">
                <img
                  src={IMAGES[t.image]}
                  alt={`${t.name}`}
                  className="w-12 h-12 rounded-full"
                  loading="lazy"
                />
                <div>
                  <p className="font-heading font-semibold text-sm text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
