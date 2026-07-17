import { motion } from "framer-motion";
import { STATS } from "@/lib/constants";
import useCountUp from "@/hooks/useCountUp";

function StatItem({ stat }) {
  const { count, ref } = useCountUp(stat.value, 2200);
  const formatted =
    stat.value >= 1000
      ? (count / 1000).toFixed(count < stat.value ? 1 : 0) + "K"
      : count.toLocaleString();

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-foreground">
        {stat.prefix || ""}
        {formatted}
        {stat.suffix}
      </div>
      <p className="mt-2 text-sm font-medium text-muted-foreground uppercase tracking-wider">
        {stat.label}
      </p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {STATS.map((stat) => (
            <StatItem key={stat.label} stat={stat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
