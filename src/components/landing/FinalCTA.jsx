import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button.jsx";

export default function FinalCTA() {
  return (
    <section className="py-24 bg-midnight relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-electric/10 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-6xl tracking-tight text-white leading-tight">
            Ready to discover great
            <span className="text-brand"> food deals</span>?
          </h2>
          <p className="mt-6 text-lg text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Join 500,000+ food lovers saving money at top restaurants — or list
            your restaurant and start growing today.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-brand hover:bg-brand-dark text-white font-semibold rounded-full px-10 h-14 text-base deal-glow group"
            >
              <a href="#deals">
                Explore Deals
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full px-10 h-14 text-base font-semibold border-2 border-neutral-600 text-white hover:bg-white/10 transition-all"
            >
              <a href="#for-business">List Your Restaurant</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
