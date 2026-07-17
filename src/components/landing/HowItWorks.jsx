import { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Compass,
  Store,
  PiggyBank,
  UserPlus,
  Megaphone,
  Users,
  TrendingUp,
} from "lucide-react";

const customerSteps = [
  {
    icon: Search,
    title: "Search",
    desc: "Enter your location or cuisine preference to find nearby restaurants with active deals.",
  },
  {
    icon: Compass,
    title: "Discover",
    desc: "Browse curated deals, flash offers, and exclusive promotions from verified restaurants.",
  },
  {
    icon: Store,
    title: "Visit",
    desc: "Show your deal at the restaurant and enjoy your meal at a fraction of the price.",
  },
  {
    icon: PiggyBank,
    title: "Save",
    desc: "Track your savings over time. Average users save $150+ per month dining out.",
  },
];

const restaurantSteps = [
  {
    icon: UserPlus,
    title: "Register",
    desc: "Create your restaurant profile in minutes. Add photos, menu, and business details.",
  },
  {
    icon: Megaphone,
    title: "Create Offers",
    desc: "Design compelling deals with our intuitive campaign builder. Set terms, limits, and schedules.",
  },
  {
    icon: Users,
    title: "Reach Customers",
    desc: "Get discovered by thousands of food lovers actively searching for dining deals nearby.",
  },
  {
    icon: TrendingUp,
    title: "Grow Revenue",
    desc: "Track performance, optimize campaigns, and watch your customer base grow month over month.",
  },
];

export default function HowItWorks() {
  const [activeTab, setActiveTab] = useState("customer");
  const steps = activeTab === "customer" ? customerSteps : restaurantSteps;

  return (
    <section id="how-it-works" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            How It Works
          </p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground">
            Start saving in four simple steps
          </h2>
        </motion.div>

        {/* Tab toggle */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex bg-white rounded-full p-1.5 border border-neutral-200 shadow-sm">
            <button
              onClick={() => setActiveTab("customer")}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === "customer"
                  ? "bg-brand text-white shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              For Customers
            </button>
            <button
              onClick={() => setActiveTab("restaurant")}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === "restaurant"
                  ? "bg-brand text-white shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              For Restaurants
            </button>
          </div>
        </div>

        {/* Steps */}
        <motion.div
          key={activeTab}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {steps.map((step, i) => (
            <div key={step.title} className="relative text-center">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-px bg-gradient-to-r from-brand/30 to-brand/10" />
              )}

              <motion.div
                className="relative inline-flex flex-col items-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="relative">
                  <div className="w-20 h-20 rounded-2xl bg-white border-2 border-brand/20 flex items-center justify-center shadow-lg">
                    <step.icon className="w-8 h-8 text-brand" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center shadow-md">
                    {i + 1}
                  </div>
                </div>
                <h3 className="mt-5 font-heading font-bold text-lg text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-xs">
                  {step.desc}
                </p>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
