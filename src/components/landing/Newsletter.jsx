import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Check, Bell, Gift, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
// import { IMAGES } from "@/lib/constants";

const FEATURES = [
  { icon: Bell, label: "Weekly deal alerts" },
  { icon: Gift, label: "Exclusive promotions" },
  { icon: Sparkles, label: "Curated foodie tips" },
];

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-brand-50/30 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid lg:grid-cols-5 rounded-3xl overflow-hidden shadow-2xl border border-brand/10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Left: Visual panel */}
          <div className="relative lg:col-span-2 bg-gradient-to-br from-brand to-brand-dark p-8 sm:p-12 flex flex-col justify-between min-h-[280px] lg:min-h-[340px] overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute bottom-0 -left-12 w-40 h-40 rounded-full bg-white/5 blur-xl" />

            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center mb-5">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white leading-tight">
                Never miss a delicious deal
              </h3>
              <p className="mt-3 text-white/80 text-sm leading-relaxed max-w-xs">
                Join 50,000+ food lovers getting the best dining deals delivered
                weekly.
              </p>
            </div>

            <div className="relative mt-8 space-y-2.5">
              {FEATURES.map((f, i) => (
                <motion.div
                  key={f.label}
                  className="flex items-center gap-2.5 text-white/90"
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center flex-shrink-0">
                    <f.icon className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-sm font-medium">{f.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Form panel */}
          <div className="lg:col-span-3 bg-white p-8 sm:p-12 flex flex-col justify-center">
            {submitted ? (
              <motion.div
                className="text-center py-8"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <div className="w-16 h-16 rounded-full bg-emerald/10 flex items-center justify-center mx-auto mb-5">
                  <Check className="w-8 h-8 text-emerald" />
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground">
                  You're subscribed!
                </h3>
                <p className="mt-2 text-muted-foreground text-sm">
                  Check your inbox for a welcome email with your first exclusive
                  deal.
                </p>
              </motion.div>
            ) : (
              <>
                <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
                  Stay updated with the newest deals
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  Get weekly curated restaurant deals, exclusive promotions, and
                  foodie tips delivered straight to your inbox.
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="mt-7 flex flex-col sm:flex-row gap-3"
                >
                  <div className="relative flex-1">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      required
                      className="w-full pl-12 pr-4 py-3.5 rounded-full border border-neutral-200 bg-neutral-50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
                      aria-label="Email address for newsletter"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="bg-brand hover:bg-brand-dark text-white text-base rounded-full px-7 py-3.5 font-semibold group transition-all whitespace-nowrap h-full"
                  >
                    Subscribe
                    <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>

                <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald" />
                    No spam
                  </span>
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald" />
                    Unsubscribe anytime
                  </span>
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald" />
                    Verified deals only
                  </span>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
