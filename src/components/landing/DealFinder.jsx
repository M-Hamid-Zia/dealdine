import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  Star,
  Tag,
  SlidersHorizontal,
  X,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DEAL_FINDER_DEALS, IMAGES } from "@/lib/constants";

const CUISINES = [
  "All",
  "Japanese",
  "Italian",
  "Steakhouse",
  "Health Food",
  "Thai",
  "Mediterranean",
  "Chinese",
  "Mexican",
  "Indian",
  "French",
  "Korean",
  "Vietnamese",
  "American",
  "Seafood",
  "BBQ",
  "Middle Eastern",
  "Spanish",
  "Greek",
  "Brazilian",
  "Ethiopian",
];

const PRICE_RANGES = [
  { label: "All Prices", min: 0, max: 100 },
  { label: "Under $15", min: 0, max: 15 },
  { label: "$15–$30", min: 15, max: 30 },
  { label: "$30–$50", min: 30, max: 50 },
  { label: "$50+", min: 50, max: 100 },
];

const DEALS_PER_PAGE = 8;

export default function DealFinder() {
  const [query, setQuery] = useState("");
  const [cuisine, setCuisine] = useState("All");
  const [priceRange, setPriceRange] = useState(PRICE_RANGES[0]);
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(DEALS_PER_PAGE);

  const filtered = useMemo(() => {
    return DEAL_FINDER_DEALS.filter((deal) => {
      const matchesQuery =
        !query ||
        deal.restaurant.toLowerCase().includes(query.toLowerCase()) ||
        deal.deal.toLowerCase().includes(query.toLowerCase()) ||
        deal.cuisine.toLowerCase().includes(query.toLowerCase());
      const matchesCuisine = cuisine === "All" || deal.cuisine === cuisine;
      const matchesPrice =
        deal.discounted >= priceRange.min && deal.discounted <= priceRange.max;
      return matchesQuery && matchesCuisine && matchesPrice;
    });
  }, [query, cuisine, priceRange]);

  useEffect(() => {
    setVisibleCount(DEALS_PER_PAGE);
  }, [query, cuisine, priceRange]);

  const visibleDeals = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  const hasFilters =
    query || cuisine !== "All" || priceRange.label !== "All Prices";

  const clearFilters = () => {
    setQuery("");
    setCuisine("All");
    setPriceRange(PRICE_RANGES[0]);
  };

  return (
    <section
      id="deal-finder"
      className="py-24 bg-gradient-to-b from-white to-brand-50/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            Deal Finder
          </p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground">
            Find your perfect dining deal
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Search and filter {DEAL_FINDER_DEALS.length}+ live restaurant deals
            by cuisine, price, and more.
          </p>
        </motion.div>

        {/* Search bar */}
        <motion.div
          className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-neutral-100 p-4 sm:p-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search restaurants, cuisines, or deals..."
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
                aria-label="Search deals"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <Button
              onClick={() => setShowFilters(!showFilters)}
              className="sm:w-auto bg-neutral-100 h-full hover:bg-neutral-200 text-foreground rounded-xl font-semibold px-5 py-3.5 transition-all flex items-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {hasFilters && <span className="w-2 h-2 rounded-full bg-brand" />}
            </Button>
          </div>

          {/* Filter panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                className="mt-4 pt-4 border-t border-neutral-100 space-y-4"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <div>
                  <label className="text-sm font-semibold text-foreground mb-2 block">
                    Cuisine
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {CUISINES.map((c) => (
                      <button
                        key={c}
                        onClick={() => setCuisine(c)}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                          cuisine === c
                            ? "bg-brand text-white"
                            : "bg-neutral-100 text-muted-foreground hover:bg-neutral-200"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-foreground mb-2 block">
                    Price Range
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {PRICE_RANGES.map((p) => (
                      <button
                        key={p.label}
                        onClick={() => setPriceRange(p)}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                          priceRange.label === p.label
                            ? "bg-brand text-white"
                            : "bg-neutral-100 text-muted-foreground hover:bg-neutral-200"
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Results count */}
        <div className="max-w-4xl mx-auto mt-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            <span className="font-bold text-foreground">{filtered.length}</span>{" "}
            deal{filtered.length !== 1 ? "s" : ""} found
          </p>
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="text-sm font-medium text-brand hover:text-brand-dark flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              Clear all
            </button>
          )}
        </div>

        {/* Results grid */}
        <div className="mt-8">
          <AnimatePresence mode="popLayout">
            {visibleDeals.length > 0 ? (
              <motion.div
                key="results"
                className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {visibleDeals.map((deal, i) => {
                  const discount = Math.round(
                    ((deal.original - deal.discounted) / deal.original) * 100,
                  );
                  return (
                    <motion.div
                      key={`${deal.restaurant}-${i}`}
                      layout
                      className="group bg-white rounded-2xl overflow-hidden border border-neutral-100 hover:border-brand/20 shadow-sm hover:shadow-xl transition-all duration-400"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ delay: (i % DEALS_PER_PAGE) * 0.05 }}
                    >
                      <div className="relative overflow-hidden">
                        <img
                          src={IMAGES[deal.image]}
                          alt={deal.deal}
                          className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute top-3 left-3 bg-brand text-white rounded-full px-2.5 py-1 text-xs font-bold shadow-md">
                          {deal.tag}
                        </div>
                        <div className="absolute top-3 right-3 bg-midnight text-white rounded-full px-2 py-1 text-xs font-bold">
                          -{discount}%
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-xs text-muted-foreground font-medium">
                            {deal.cuisine}
                          </p>
                          <div className="flex items-center gap-0.5">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            <span className="text-xs font-bold text-foreground">
                              {deal.rating}
                            </span>
                          </div>
                        </div>
                        <h3 className="font-heading font-bold text-sm text-foreground leading-snug mb-2">
                          {deal.deal}
                        </h3>
                        <div className="flex items-center gap-1 text-muted-foreground mb-3">
                          <MapPin className="w-3 h-3" />
                          <span className="text-xs">{deal.distance}</span>
                          <span className="text-xs text-neutral-300 mx-1">
                            •
                          </span>
                          <span className="text-xs font-medium text-foreground">
                            {deal.restaurant}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="text-lg font-heading font-extrabold text-brand">
                              ${deal.discounted.toFixed(0)}
                            </span>
                            <span className="text-xs text-muted-foreground line-through">
                              ${deal.original.toFixed(0)}
                            </span>
                          </div>
                          <Tag className="w-3.5 h-3.5 text-brand/40" />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                className="text-center py-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="w-16 h-16 rounded-2xl bg-neutral-100 flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground">
                  No deals found
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Try adjusting your filters or search terms.
                </p>
                <Button
                  onClick={clearFilters}
                  className="mt-5 bg-brand hover:bg-brand-dark text-white rounded-full font-semibold px-6"
                >
                  Clear filters
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* See More button */}
        {hasMore && visibleDeals.length > 0 && (
          <div className="text-center mt-10">
            <Button
              onClick={() => setVisibleCount((c) => c + DEALS_PER_PAGE)}
              className="bg-brand hover:bg-brand-dark text-white rounded-full font-semibold px-8 py-3 h-12 group transition-all"
            >
              See More Deals
              <ChevronDown className="w-4 h-4 ml-1.5 group-hover:translate-y-0.5 transition-transform" />
            </Button>
            <p className="mt-3 text-sm text-muted-foreground">
              Showing {visibleDeals.length} of {filtered.length} deals
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
