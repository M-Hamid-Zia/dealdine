import { motion } from "framer-motion";
import { IMAGES, LOGOS } from "@/lib/constants";

export default function TrustedBy() {
  return (
    <section className="py-16 border-y border-neutral-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          className="text-center text-sm font-medium text-muted-foreground uppercase tracking-widest mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Trusted by 2,500+ restaurants worldwide
        </motion.p>
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
          {LOGOS.map((logo, i) => (
            <motion.div
              key={logo.image}
              className="flex items-center justify-center"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <img
                src={IMAGES[logo.image]}
                alt={`Restaurant logo ${i + 1}`}
                className="h-10 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
