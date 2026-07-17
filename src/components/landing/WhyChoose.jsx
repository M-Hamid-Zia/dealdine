import { motion } from "framer-motion";
import {
  Wallet,
  Tag,
  ShieldCheck,
  Zap,
  MapPin,
  Heart,
  Search,
  Lock,
} from "lucide-react";

const benefits = [
  {
    icon: Wallet,
    title: "Save Money",
    desc: "Average 30% savings on every meal with exclusive restaurant deals and promotions.",
  },
  {
    icon: Tag,
    title: "Exclusive Deals",
    desc: "Access limited-time offers and flash deals you won't find anywhere else.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Restaurants",
    desc: "Every restaurant is verified for quality, hygiene, and authentic deal offerings.",
  },
  {
    icon: Zap,
    title: "Real-Time Offers",
    desc: "Live deals that update in real time — never miss a flash promotion again.",
  },
  {
    icon: MapPin,
    title: "Nearby Discovery",
    desc: "GPS-powered discovery finds the best dining deals within walking distance.",
  },
  {
    icon: Heart,
    title: "Save Favorites",
    desc: "Bookmark your favorite restaurants and get notified when they post new deals.",
  },
  {
    icon: Search,
    title: "Smart Search",
    desc: "Filter by cuisine, price, distance, rating, and deal type to find your perfect meal.",
  },
  {
    icon: Lock,
    title: "Secure Platform",
    desc: "Enterprise-grade security protects your data and payment information.",
  },
];

export default function WhyChoose() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            Why DealDine
          </p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground">
            Everything you need to dine smarter
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Built for food lovers who want great experiences without
            overspending.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              className="group relative bg-neutral-50 hover:bg-white rounded-2xl p-6 border border-transparent hover:border-brand/20 hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <div className="w-12 h-12 rounded-xl bg-brand-50 group-hover:bg-brand group-hover:text-white flex items-center justify-center transition-colors duration-300">
                <b.icon className="w-6 h-6 text-brand group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="mt-4 font-heading font-bold text-lg text-foreground">
                {b.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {b.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
