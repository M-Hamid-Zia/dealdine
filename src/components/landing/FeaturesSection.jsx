import { motion } from "framer-motion";
import {
  Search,
  Map,
  SlidersHorizontal,
  UserCircle,
  MessageSquare,
  Heart,
  Bell,
  CalendarCheck,
  QrCode,
  Sparkles,
  BarChart3,
  Smartphone,
} from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Smart Search",
    desc: "AI-powered search with autocomplete, cuisine filters, and location awareness.",
  },
  {
    icon: Map,
    title: "Map Integration",
    desc: "Visual map-based discovery to explore restaurants and deals around you.",
  },
  {
    icon: SlidersHorizontal,
    title: "Advanced Filters",
    desc: "Filter by price, distance, rating, cuisine, deal type, and availability.",
  },
  {
    icon: UserCircle,
    title: "Restaurant Profiles",
    desc: "Rich profiles with menus, photos, hours, and real customer reviews.",
  },
  {
    icon: MessageSquare,
    title: "Reviews & Ratings",
    desc: "Authentic customer reviews to help you choose the best dining experience.",
  },
  {
    icon: Heart,
    title: "Favorites Collection",
    desc: "Save and organize your favorite restaurants into personalized collections.",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    desc: "Get alerts when your favorite restaurants post new deals or flash offers.",
  },
  {
    icon: CalendarCheck,
    title: "Reservations",
    desc: "Book tables directly through the platform with deal pre-applied.",
  },
  {
    icon: QrCode,
    title: "QR Code Deals",
    desc: "Scan QR codes at restaurants to unlock exclusive in-store promotions.",
  },
  {
    icon: Sparkles,
    title: "AI Recommendations",
    desc: "Personalized suggestions based on your preferences, history, and location.",
  },
  {
    icon: BarChart3,
    title: "Business Analytics",
    desc: "Comprehensive dashboards with insights on campaigns, traffic, and revenue.",
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    desc: "Beautiful native apps for iOS and Android with offline deal access.",
  },
];

export default function FeaturesSection() {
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
            Features
          </p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground">
            Packed with everything you need
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            A comprehensive platform built for diners and restaurant owners
            alike.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="group p-5 rounded-2xl bg-neutral-50 hover:bg-brand-50 border border-transparent hover:border-brand/10 transition-all duration-300 cursor-default"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <div className="w-10 h-10 rounded-lg bg-white group-hover:bg-brand flex items-center justify-center shadow-sm transition-colors duration-300">
                <f.icon className="w-5 h-5 text-brand group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="mt-3 font-heading font-bold text-foreground">
                {f.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
