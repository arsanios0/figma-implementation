import { motion } from "framer-motion";

export default function Section({ eyebrow, title, text, cta, items = [], reverse }) {
  const content = (
    <div className="space-y-4">
      {eyebrow && <p className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">{eyebrow}</p>}
      {title && <h2 className="text-2xl sm:text-3xl font-semibold">{title}</h2>}
      {text && <p className="text-gray-600 dark:text-gray-300">{text}</p>}
      {items.length > 0 && (
        <ul className="list-disc pl-5 text-gray-600 dark:text-gray-300 space-y-1">
          {items.map((it, i) => <li key={i}>{it}</li>)}
        </ul>
      )}
      {cta && (
        <div className="pt-2">
          <a className="btn-primary" href={cta.href || "#"}>{cta.label || "Learn more"}</a>
        </div>
      )}
    </div>
  );

  const visual = (
    <motion.div
      className="card p-6 lg:p-8"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.01 }}
    >
      <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800" />
    </motion.div>
  );

  return (
    <section id="features" className="py-16 sm:py-20">
      <div className={`grid lg:grid-cols-2 gap-10 items-center ${reverse ? "lg:[&>div:first-child]:order-2" : ""}`}>
        {content}
        {visual}
      </div>
    </section>
  );
}
