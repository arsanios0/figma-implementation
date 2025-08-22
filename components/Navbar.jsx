import { motion } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-gray-900/60 border-b border-black/5"
    >
      <nav className="container-p max-w-7xl mx-auto flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <span className="inline-block h-8 w-8 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500" />
          <span className="font-semibold">Product</span>
        </div>

        <div className="flex items-center gap-2">
          <a href="#features" className="btn-ghost">Features</a>
          <a href="#pricing" className="btn-ghost">Pricing</a>
          <a href="#contact" className="btn-ghost">Contact</a>
          <ThemeToggle />
        </div>
      </nav>
    </motion.header>
  );
}
