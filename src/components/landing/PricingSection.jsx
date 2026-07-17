import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRICING_PLANS } from "@/lib/constants";
import { useNavigate } from "react-router-dom";

export default function PricingSection() {
  const [yearly, setYearly] = useState(false);
  const navigate = useNavigate();

  return (
    <section id="pricing" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            Pricing
          </p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Start free. Upgrade when your business is ready to scale.
          </p>
        </motion.div>

        {/* Toggle */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex items-center gap-3 bg-white rounded-full p-1.5 border border-neutral-200 shadow-sm">
            <button
              onClick={() => setYearly(false)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                !yearly
                  ? "bg-brand text-white shadow-md"
                  : "text-muted-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                yearly
                  ? "bg-brand text-white shadow-md"
                  : "text-muted-foreground"
              }`}
            >
              Yearly
              <span className="ml-1.5 text-xs font-bold text-emerald bg-emerald/10 rounded-full px-1.5 py-0.5">
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRICING_PLANS.map((plan, i) => {
            const price = yearly ? plan.yearlyPrice : plan.monthlyPrice;
            return (
              <motion.div
                key={plan.name}
                className={`relative bg-white rounded-2xl p-6 border-2 transition-all duration-300 ${
                  plan.highlighted
                    ? "border-brand shadow-xl scale-105 z-10"
                    : "border-neutral-100 hover:border-neutral-200 shadow-sm"
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand text-white text-xs font-bold rounded-full px-4 py-1 shadow-md">
                    Most Popular
                  </div>
                )}
                <h3 className="font-heading font-bold text-lg text-foreground">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {plan.description}
                </p>
                <div className="mt-5 mb-6">
                  <span className="text-4xl font-heading font-extrabold text-foreground">
                    ${price}
                  </span>
                  {price > 0 && (
                    <span className="text-muted-foreground text-sm">
                      /month
                    </span>
                  )}
                </div>
                <Button
                  onClick={() => {
                    if (plan.name === "Free") {
                      navigate("/register");
                    } else if (plan.name === "Enterprise") {
                      window.location.href = "#for-business";
                    } else {
                      navigate("/register");
                    }
                  }}
                  className={`w-full rounded-full font-semibold transition-all ${
                    plan.highlighted
                      ? "bg-brand hover:bg-brand-dark text-white deal-glow-sm"
                      : "bg-neutral-100 hover:bg-neutral-200 text-foreground"
                  }`}
                >
                  {plan.cta}
                </Button>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <Check
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlighted ? "text-brand" : "text-emerald"}`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
