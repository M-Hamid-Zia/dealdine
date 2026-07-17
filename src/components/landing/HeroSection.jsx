import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  MapPin,
  Star,
  Clock,
  TrendingUp,
  Sparkles,
  Search,
  UtensilsCrossed,
  Flame,
  BadgePercent,
} from "lucide-react";
import { Button } from "../ui/button.jsx";
import { IMAGES } from "../../lib/constants.js";
import personF1 from "../../assets/images/person/person-f-1.webp";
import personF2 from "../../assets/images/person/person-f-2.webp";
import personF3 from "../../assets/images/person/person-f-3.webp";
import personM1 from "../../assets/images/person/person-m-1.webp";
import personM2 from "../../assets/images/person/person-m-2.webp";

gsap.registerPlugin(ScrollTrigger);

const headlineParts = [
  { text: "Discover", brand: false },
  { text: "Amazing", brand: true },
  { text: "Deals", brand: false },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const wordVariants = {
  hidden: { opacity: 0, y: 50, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const FloatingPill = ({
  children,
  className,
  delay = 0,
  floatDuration = 5,
}) => (
  <motion.div
    className={`absolute z-30 ${className}`}
    initial={{ opacity: 0, scale: 0.7, y: 10 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{
      delay: 1.2 + delay,
      duration: 0.5,
      type: "spring",
      stiffness: 200,
    }}
  >
    <div
      className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/60 px-3.5 py-2.5"
      style={{ animation: `float ${floatDuration}s ease-in-out infinite` }}
    >
      {children}
    </div>
  </motion.div>
);

export default function HeroSection() {
  const heroRef = useRef(null);
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const visualRef = useRef(null);
  const fadeRef = useRef(null);
  const [location, setLocation] = useState("");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(blob1Ref.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });
      gsap.to(blob2Ref.current, {
        yPercent: -25,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });
      gsap.to(visualRef.current, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
      gsap.to(fadeRef.current, {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-50/60 via-white to-neutral-50" />

      {/* Animated gradient blobs */}
      <div
        ref={blob1Ref}
        className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 107, 53, 0.5), transparent 65%)",
        }}
      />
      <div
        ref={blob2Ref}
        className="absolute bottom-0 -left-20 w-[450px] h-[450px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 142, 101, 0.5), transparent 65%)",
        }}
      />

      {/* Dot grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
          backgroundSize: "5px 5px",
        }}
      />

      {/* Scroll fade overlay */}
      <div
        ref={fadeRef}
        className="absolute inset-0 bg-white pointer-events-none"
        style={{ opacity: 0 }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* === LEFT: Content === */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur border border-brand/15 rounded-full pl-1.5 pr-4 py-1.5 mb-6 shadow-sm"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0.1}
            >
              <span className="flex items-center gap-1 bg-brand text-white rounded-full px-2.5 py-1 text-xs font-bold">
                <Sparkles className="w-3 h-3" /> NEW
              </span>
              <span className="text-sm font-medium text-neutral-600">
                2,500+ restaurants · 15,000+ live deals
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-[4.5rem] tracking-tight text-midnight leading-[1.08]"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {headlineParts.map((part, i) => (
                <span
                  key={i}
                  className="inline-flex overflow-hidden mr-[0.25em] align-bottom"
                >
                  <motion.span
                    variants={wordVariants}
                    className={`inline-block ${part.brand ? "text-brand relative" : ""}`}
                  >
                    {part.text}
                    {part.brand && (
                      <motion.svg
                        className="absolute -bottom-1 left-0 w-full"
                        viewBox="0 0 200 8"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                      >
                        <motion.path
                          d="M2,5 Q50,1 100,4 T198,3"
                          stroke="#FF6B35"
                          strokeWidth="3.5"
                          fill="none"
                          strokeLinecap="round"
                        />
                      </motion.svg>
                    )}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="mt-6 text-lg lg:text-xl text-neutral-600 leading-relaxed max-w-xl mx-auto lg:mx-0"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0.9}
            >
              Save up to <span className="font-bold text-brand">50%</span> at
              top-rated restaurants near you. Real-time offers, verified venues,
              and exclusive promotions — all in one platform.
            </motion.p>

            {/* Location search bar */}
            <motion.form
              className="mt-7 flex items-center gap-2 bg-white rounded-2xl shadow-lg border border-neutral-100 p-2 max-w-xl mx-auto lg:mx-0"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={1}
              onSubmit={(e) => {
                e.preventDefault();
                const el = document.getElementById("deal-finder");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <div className="relative flex-1 flex items-center">
                <MapPin className="absolute left-3 w-4 h-4 text-brand flex-shrink-0" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter your city or zip code..."
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                  aria-label="Enter your location to find deals"
                />
              </div>
              <Button
                type="submit"
                className="bg-brand hover:bg-brand-dark text-white rounded-xl font-semibold px-5 h-11 text-sm group transition-all whitespace-nowrap"
              >
                <Search className="w-4 h-4 lg:hidden" />
                <span className="hidden lg:inline">Find Deals</span>
                <ArrowRight className="w-4 h-4 ml-1.5 hidden lg:block group-hover:translate-x-0.5 transition-transform" />
              </Button>
            </motion.form>

            {/* Trust indicators */}
            <motion.div
              className="mt-9 flex items-center gap-5 justify-center lg:justify-start"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={1.3}
            >
              <div className="flex -space-x-3">
                {[personF1, personM1, personF2, personM2, personF3].map(
                  (src, i) => (
                    <motion.div
                      key={src}
                      className="w-9 h-9 rounded-full border-2 border-white overflow-hidden shadow-sm"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        delay: 1.4 + i * 0.07,
                        type: "spring",
                        stiffness: 200,
                      }}
                    >
                      <img
                        src={src}
                        alt={`Happy diner ${i + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </motion.div>
                  ),
                )}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                  <span className="text-sm font-bold text-foreground ml-1">
                    4.9
                  </span>
                </div>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Loved by 500K+ happy diners
                </p>
              </div>
            </motion.div>
          </div>

          {/* === RIGHT: Visual === */}
          <motion.div
            ref={visualRef}
            className="relative order-1 lg:order-2 hero-tilt"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Main featured image card */}
            <motion.div
              className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              <img
                src={IMAGES.hero}
                alt="Premium sushi platter featured as DealDine's deal of the day"
                className="w-full h-72 sm:h-80 lg:h-96 object-cover"
                loading="eager"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 via-transparent to-transparent" />

              {/* Deal badge on image */}
              <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-brand text-white rounded-full px-3 py-1.5 text-xs font-bold shadow-lg">
                <BadgePercent className="w-3.5 h-3.5" />
                Deal of the Day
              </div>

              {/* Price overlay on image */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <p className="text-white font-heading font-bold text-lg drop-shadow-lg">
                    Sakura Garden
                  </p>
                  <p className="text-white/80 text-xs flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> 0.8 km away · Japanese
                  </p>
                </div>
                <div className="bg-white/95 backdrop-blur rounded-xl px-3 py-1.5 shadow-lg">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-brand font-heading font-extrabold text-xl">
                      $14
                    </span>
                    <span className="text-xs text-muted-foreground line-through">
                      $28
                    </span>
                  </div>
                  <p className="text-[10px] font-bold text-emerald text-center">
                    50% OFF
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Floating: Revenue growth card */}
            <FloatingPill
              className="hidden sm:block top-11 -left-4 lg:-left-10"
              delay={0}
              floatDuration={5}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald/10 flex items-center justify-center">
                  <TrendingUp className="w-4.5 h-4.5 text-emerald" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground leading-none">
                    +42%
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Revenue growth
                  </p>
                </div>
              </div>
            </FloatingPill>

            {/* Floating: Flash deal timer */}
            <FloatingPill
              className="bottom-28 -right-2 sm:-right-4 lg:-right-9"
              delay={0.4}
              floatDuration={6}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center">
                  <Clock className="w-4.5 h-4.5 text-brand" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground leading-none">
                    Flash Deal!
                  </p>
                  <p className="text-xs text-brand font-bold mt-0.5">
                    Ends in 2h 14m
                  </p>
                </div>
              </div>
            </FloatingPill>

            {/* Floating: Stats badge (desktop only) */}
            <FloatingPill
              className="hidden lg:flex bottom-16 -left-6"
              delay={0.7}
              floatDuration={7}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center">
                  <Star className="w-4.5 h-4.5 fill-amber-400 text-amber-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground leading-none">
                    4.9 Rating
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    2,847 reviews
                  </p>
                </div>
              </div>
            </FloatingPill>

            {/* Decorative ring (desktop) */}
            <motion.div
              className="hidden lg:block absolute -top-8 -right-8 w-24 h-24 rounded-full border-2 border-dashed border-brand/20"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            >
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-brand shadow-md" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-xs text-neutral-400 font-medium tracking-wider uppercase">
          Scroll
        </span>
        <div className="w-5 h-9 rounded-full border-2 border-neutral-300 flex items-start justify-center p-1.5">
          <motion.div
            className="w-1 h-2 rounded-full bg-neutral-400"
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        </div>
      </motion.div>
    </section>
  );
}
