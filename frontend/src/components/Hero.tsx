import { ArrowRight, BarChart3, Database, ShieldCheck, Workflow } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section className="dashboard-grid relative">
      <div className="container-shell grid min-h-[calc(100vh-4rem)] items-center gap-12 py-14 lg:grid-cols-[1fr_0.92fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="mb-5 inline-flex rounded-md border border-line bg-white/5 px-3 py-2 text-sm text-brand">Python · Django · Automation · Business Systems</p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.05] text-white md:text-6xl">
            Build Business Software That Saves Time, Reduces Manual Work, and Scales With Your Company
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Python Developer with 3.5+ years of experience building custom web applications, automation systems, dashboards, CRMs, inventory platforms, and business websites using Django, Flask, PostgreSQL, Docker, and modern frontend technologies.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 font-semibold text-ink transition hover:bg-brand">
              Get a Free Consultation <ArrowRight size={18} />
            </Link>
            <Link to="/projects" className="inline-flex items-center justify-center rounded-md border border-line px-5 py-3 font-semibold text-white transition hover:bg-white/10">
              View Projects
            </Link>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }} className="glass shadow-glow rounded-lg p-4">
          <div className="rounded-md border border-line bg-ink/80 p-4">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Operations dashboard</p>
                <h3 className="text-xl font-bold">Business workflow health</h3>
              </div>
              <span className="rounded-md bg-brand/15 px-3 py-1 text-sm text-brand">Live</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["Manual hours saved", "78", "per month", Workflow],
                ["Lead response", "42%", "faster", BarChart3],
                ["Stock accuracy", "99%", "visibility", Database],
                ["Access control", "Secure", "roles", ShieldCheck],
              ].map(([label, value, sub, Icon]) => (
                <div key={label as string} className="rounded-md border border-line bg-white/[0.04] p-4">
                  <Icon className="mb-5 text-cyan" size={22} />
                  <p className="text-sm text-slate-400">{label as string}</p>
                  <p className="mt-1 text-2xl font-bold">{value as string}</p>
                  <p className="text-sm text-slate-500">{sub as string}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 h-28 rounded-md border border-line bg-gradient-to-r from-brand/20 via-cyan/20 to-coral/20 p-4">
              <div className="flex h-full items-end gap-2">
                {[44, 62, 51, 76, 68, 88, 81, 96].map((height, index) => (
                  <div key={index} className="flex-1 rounded-sm bg-white/70" style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

