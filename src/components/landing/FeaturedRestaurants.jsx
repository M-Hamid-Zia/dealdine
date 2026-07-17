import { motion } from "framer-motion";
import { Star, MapPin, Tag } from "lucide-react";
import { RESTAURANTS, IMAGES } from "@/lib/constants";

function RestaurantCard({ restaurant, index }) {
  return (
    <motion.div
      className="group bg-white rounded-2xl overflow-hidden border border-neutral-100 hover:border-brand/20 shadow-sm hover:shadow-xl transition-all duration-400"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
    >
      <div className="relative overflow-hidden">
        <img
          src={IMAGES[restaurant.image]}
          alt={`${restaurant.name} featured dish`}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-sm font-bold text-foreground">
            {restaurant.rating}
          </span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-heading font-bold text-foreground">
            {restaurant.name}
          </h3>
          <span className="text-xs text-muted-foreground font-medium">
            {restaurant.cuisine}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground mb-3">
          <MapPin className="w-3.5 h-3.5" />
          <span className="text-sm">{restaurant.distance}</span>
        </div>
        <div className="flex items-center gap-2 bg-brand-50 rounded-lg px-3 py-2">
          <Tag className="w-4 h-4 text-brand" />
          <span className="text-sm font-semibold text-brand-700">
            {restaurant.deal}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedRestaurants() {
  return (
    <section id="restaurants" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            Featured
          </p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground">
            Top-rated restaurants with live deals
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Handpicked restaurants serving up the best food and the best value.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESTAURANTS.map((r, i) => (
            <RestaurantCard key={r.name} restaurant={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
