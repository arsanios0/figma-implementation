import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mt-20 border-t border-black/5"
    >
      <div className="container-p max-w-7xl mx-auto py-8 text-sm text-gray-500 dark:text-gray-400 flex items-center justify-between">
        <p>© {new Date().getFullYear()} All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Terms</a>
        </div>
      </div>
    </motion.footer>
  );
}
