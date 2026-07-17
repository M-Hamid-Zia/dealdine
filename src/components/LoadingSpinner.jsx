export default function LoadingSpinner() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm">
      {/* Main spinner container */}
      <div className="relative flex items-center justify-center">
        {/* Outer orbital ring */}
        <div
          className="absolute animate-spin-slow"
          style={{ animationDuration: "3s" }}
        >
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
            <defs>
              <linearGradient
                id="spinGradient1"
                x1="0"
                y1="0"
                x2="120"
                y2="120"
              >
                <stop offset="0%" stopColor="#FF6B35" />
                <stop offset="50%" stopColor="#FF8F65" />
                <stop offset="100%" stopColor="#FF6B35" />
              </linearGradient>
              <linearGradient
                id="spinGradient2"
                x1="120"
                y1="0"
                x2="0"
                y2="120"
              >
                <stop offset="0%" stopColor="#22C55E" />
                <stop offset="50%" stopColor="#4ADE80" />
                <stop offset="100%" stopColor="#22C55E" />
              </linearGradient>
              <linearGradient
                id="spinGradient3"
                x1="60"
                y1="0"
                x2="60"
                y2="120"
              >
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="50%" stopColor="#60A5FA" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="url(#spinGradient1)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="120 220"
              strokeDashoffset="0"
              className="opacity-60"
            />
          </svg>
        </div>

        {/* Middle orbital ring - opposite direction */}
        <div
          className="absolute animate-spin-reverse"
          style={{ animationDuration: "2.5s" }}
        >
          <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
            <circle
              cx="45"
              cy="45"
              r="39"
              stroke="url(#spinGradient2)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="80 160"
              strokeDashoffset="40"
              className="opacity-80"
            />
          </svg>
        </div>

        {/* Inner orbital ring */}
        <div
          className="absolute animate-spin-slower"
          style={{ animationDuration: "4s" }}
        >
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <circle
              cx="30"
              cy="30"
              r="24"
              stroke="url(#spinGradient3)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="50 100"
              strokeDashoffset="15"
            />
          </svg>
        </div>

        {/* Expanding ring effect */}
        <div className="absolute w-20 h-20 rounded-full border-2 border-brand/20 animate-scale-ring" />

        {/* Central pulsing core */}
        <div className="relative flex items-center justify-center">
          <div className="absolute w-3 h-3 bg-brand rounded-full animate-ping opacity-75" />
          <div className="w-4 h-4 bg-brand rounded-full animate-pulse-glow" />
        </div>
      </div>

      {/* Animated progress bar */}
      <div className="mt-16 w-40 h-1 bg-brand-100 rounded-full overflow-hidden">
        <div className="h-full w-full bg-gradient-to-r from-brand via-emerald to-electric rounded-full animate-progress-fill" />
      </div>

      {/* Animated text with staggered fade-in */}
      <div className="mt-5 flex items-center gap-1">
        {["L", "o", "a", "d", "i", "n", "g", "."].map((char, i) => (
          <span
            key={i}
            className="text-sm font-heading font-semibold text-muted-foreground animate-fade-up"
            style={{
              animationDelay: `${i * 0.08}s`,
              animationDuration: "0.4s",
              opacity: 0,
            }}
          >
            {char === "." ? (
              <span className="inline-flex gap-1">
                <span
                  className="w-1 h-1 bg-brand rounded-full inline-block"
                  style={{
                    animation: `bounce-dot 1.4s ease-in-out ${0 * 0.2}s infinite`,
                  }}
                />
                <span
                  className="w-1 h-1 bg-brand rounded-full inline-block"
                  style={{
                    animation: `bounce-dot 1.4s ease-in-out ${1 * 0.2}s infinite`,
                  }}
                />
                <span
                  className="w-1 h-1 bg-brand rounded-full inline-block"
                  style={{
                    animation: `bounce-dot 1.4s ease-in-out ${2 * 0.2}s infinite`,
                  }}
                />
              </span>
            ) : (
              char
            )}
          </span>
        ))}
      </div>

      {/* Subtle loading message */}
      <p className="mt-2 text-xs text-muted-foreground/60 font-body animate-fade-up tracking-wide">
        Please wait a moment
      </p>
    </div>
  );
}
