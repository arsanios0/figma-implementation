import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return (
    <button className="btn-ghost" aria-label="Toggle theme">Theme</button>
  );

  const current = theme === "system" ? systemTheme : theme;

  return (
    <button
      className="btn-ghost"
      onClick={() => setTheme(current === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      <div className="relative w-6 h-6">
        <AnimatePresence initial={false} mode="wait">
          {current === "dark" ? (
            <motion.span
              key="moon"
              initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 200, damping: 16 }}
              className="absolute inset-0"
            >
              {/* Moon */}
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
                <path d="M21.64 13a1 1 0 0 0-1.05-1.3 8 8 0 0 1-8.29-10 1 1 0 0 0-1.64-.78A10 10 0 1 0 21.64 13z"/>
              </svg>
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{ rotate: 90, opacity: 0, scale: 0.8 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -90, opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 200, damping: 16 }}
              className="absolute inset-0"
            >
              {/* Sun */}
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
                <path d="M6.76 4.84l-1.8-1.79L3.17 4.84 4.96 6.63l1.8-1.79zm10.48 0l1.8-1.79 1.79 1.79-1.79 1.79-1.8-1.79zM12 4V1h0v3zm0 19v-3h0v3zM4.96 17.37l-1.79 1.79 1.79 1.79 1.8-1.79-1.8-1.79zM19.04 17.37l1.79 1.79-1.79 1.79-1.8-1.79 1.8-1.79zM1 12h3-3zm19 0h3-3z"/>
                <circle cx="12" cy="12" r="4"/>
              </svg>
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </button>
  );
}
