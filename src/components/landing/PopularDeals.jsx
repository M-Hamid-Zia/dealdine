import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DEALS, IMAGES } from "@/lib/constants";

function Countdown({ seconds: initialSeconds }) {
  const [secs, setSecs] = useState(initialSeconds);

  useEffect(() => {
    const interval = setInterval(
      () => setSecs((s) => (s > 0 ? s - 1 : 0)),
      1000,
    );
    return () => clearInterval(interval);
  }, []);

  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div className="flex items-center gap-1.5 text-sm font-mono">
      <Clock className="w-3.5 h-3.5 text-brand" />
      <span className="font-semibold text-foreground">
        {pad(h)}:{pad(m)}:{pad(s)}
      </span>
    </div>
  );
}

function DealCard({ deal, index }) {
  const discount = Math.round(
    ((deal.original - deal.discounted) / deal.original) * 100,
  );

  return (
    <motion.div
      className="group bg-white rounded-2xl overflow-hidden border border-neutral-100 hover:border-brand/20 shadow-sm hover:shadow-xl transition-all duration-400 flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <div className="relative overflow-hidden">
        <img
          src={IMAGES[deal.image]}
          alt={deal.deal}
          className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-brand text-white rounded-full px-3 py-1 text-xs font-bold shadow-md">
          <Flame className="w-3 h-3" />
          {deal.tag}
        </div>
        <div className="absolute top-3 right-3 bg-midnight text-white rounded-full px-2.5 py-1 text-xs font-bold">
          -{discount}%
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <p className="text-xs text-muted-foreground font-medium mb-1">
          {deal.restaurant}
        </p>
        <h3 className="font-heading font-bold text-foreground mb-3">
          {deal.deal}
        </h3>
        <div className="flex items-center justify-between mb-4 mt-auto">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-heading font-extrabold text-brand">
              ${deal.discounted.toFixed(2)}
            </span>
            <span className="text-sm text-muted-foreground line-through">
              ${deal.original.toFixed(2)}
            </span>
          </div>
          <Countdown seconds={deal.endsIn} />
        </div>
        <Button className="w-full bg-brand hover:bg-brand-dark text-white rounded-full font-semibold transition-all mt-auto">
          Claim Deal
        </Button>
      </div>
    </motion.div>
  );
}

export default function PopularDeals() {
  return (
    <section id="deals" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            Popular Deals
          </p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground">
            Today's hottest dining offers
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Limited-time deals you don't want to miss. Grab them before they're
            gone.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DEALS.map((d, i) => (
            <DealCard key={d.deal} deal={d} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
