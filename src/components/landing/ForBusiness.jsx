import { motion } from "framer-motion";
import {
  ArrowRight,
  Users,
  BarChart3,
  Megaphone,
  Award,
  Settings,
  LineChart,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  {
    icon: Users,
    title: "More Customers",
    desc: "Reach thousands of hungry diners actively searching for deals nearby.",
  },
  {
    icon: BarChart3,
    title: "Business Analytics",
    desc: "Track deal performance, customer demographics, and revenue impact in real time.",
  },
  {
    icon: Megaphone,
    title: "Smart Promotion",
    desc: "Create targeted campaigns that fill empty tables during off-peak hours.",
  },
  {
    icon: Award,
    title: "Premium Placement",
    desc: "Get featured at the top of search results and deal feeds for maximum visibility.",
  },
  {
    icon: Settings,
    title: "Easy Management",
    desc: "Intuitive dashboard to create, edit, and schedule deals in minutes.",
  },
  {
    icon: LineChart,
    title: "Performance Insights",
    desc: "Understand which promotions drive the most foot traffic and revenue.",
  },
];

export default function ForBusiness() {
  return (
    <section
      id="for-business"
      className="py-24 bg-gradient-to-b from-neutral-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
              For Restaurant Owners
            </p>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground leading-tight">
              Grow your restaurant without expensive advertising
            </h2>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              DealDine connects your restaurant with customers who are ready to
              dine. No billboards, no expensive ad campaigns — just smart,
              performance-driven promotion that delivers real results.
            </p>
            <div className="mt-8 h-13 flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-brand hover:bg-brand-dark text-white font-semibold rounded-full px-8 text-base group"
              >
                <a href="#pricing">
                  Join as Restaurant Partner
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6">
              <div>
                <div className="text-2xl font-heading font-extrabold text-foreground">
                  40%
                </div>
                <p className="text-sm text-muted-foreground">
                  Avg. traffic increase
                </p>
              </div>
              <div>
                <div className="text-2xl font-heading font-extrabold text-foreground">
                  5x
                </div>
                <p className="text-sm text-muted-foreground">
                  ROI vs traditional ads
                </p>
              </div>
              <div>
                <div className="text-2xl font-heading font-extrabold text-foreground">
                  92%
                </div>
                <p className="text-sm text-muted-foreground">
                  Partner retention rate
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right benefits */}
          <motion.div
            className="grid sm:grid-cols-2 gap-5"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                className="bg-white rounded-2xl p-5 border border-neutral-100 hover:border-brand/20 hover:shadow-md transition-all duration-300"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.06 }}
              >
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center mb-3">
                  <b.icon className="w-5 h-5 text-brand" />
                </div>
                <h3 className="font-heading font-bold text-foreground">
                  {b.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                  {b.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
