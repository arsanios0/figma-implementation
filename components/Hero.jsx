import { motion } from "framer-motion";

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Hero() {
  return (
    <section id="hero" className="py-20 sm:py-28">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <motion.div variants={item} className="space-y-6">
          <p className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">Launch</p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            Match the Figma design with pixel precision
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Built with reusable components and elegant motion. Replace text, colors, and spacing to mirror the Figma file.
          </p>
          <div className="flex flex-wrap gap-3">
            <a className="btn-primary" href="#features">View Features</a>
            <a className="btn-ghost" href="#contact">Contact</a>
          </div>
        </motion.div>

        <motion.div
          variants={item}
          className="card p-6 lg:p-8 relative overflow-hidden"
          whileHover={{ scale: 1.01 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <div className="aspect-video rounded-xl bg-gradient-to-br from-blue-600/20 to-cyan-400/10 ring-1 ring-black/10" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="absolute -bottom-6 -right-6 w-40 h-40 rounded-full bg-blue-500/10 blur-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
