import { motion } from "framer-motion";

export function Section({ eyebrow, title, children }: { eyebrow?: string; title: string; children: React.ReactNode }) {
  return (
    <section className="container-shell py-16 md:py-24">
      <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }}>
        {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand">{eyebrow}</p>}
        <h2 className="max-w-3xl text-3xl font-bold leading-tight text-white md:text-5xl">{title}</h2>
        <div className="mt-9">{children}</div>
      </motion.div>
    </section>
  );
}

