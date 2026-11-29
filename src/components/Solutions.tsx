"use client";
import { motion } from "framer-motion";
import { BrainCircuit, Activity, Users, Database, Bot, BarChart3, HeartPulse, ClipboardList } from "lucide-react";

const solutions = [
  { icon: BrainCircuit, color: "from-emerald-600 to-teal-500", border: "border-emerald-500/20", title: "Patient Risk Prediction",    desc: "ML models score every inpatient for sepsis, deterioration, and readmission risk in real-time — giving clinicians actionable early warnings." },
  { icon: Activity,     color: "from-blue-600 to-cyan-500",    border: "border-blue-500/20",    title: "Clinical Ops Dashboard",     desc: "Live visibility into bed occupancy, OT utilisation, ER wait times, and discharge flow — all in one command centre for hospital leadership." },
  { icon: Users,        color: "from-violet-600 to-purple-500",border: "border-violet-500/20",  title: "Patient Flow Optimisation",  desc: "AI models predict admission surges, automate bed assignments, and reduce ALOS — improving throughput without adding capacity." },
  { icon: Bot,          color: "from-teal-600 to-emerald-500", border: "border-teal-500/20",    title: "Admin Process Automation",   desc: "Automate billing, discharge summaries, appointment scheduling, and insurance pre-auth using AI agents — cut admin cost by 40%." },
  { icon: Database,     color: "from-cyan-600 to-blue-500",    border: "border-cyan-500/20",    title: "Clinical Data Integration",  desc: "Unify EMR, LIS, RIS, PACS and billing systems into a single data layer. No more siloed data, no manual reporting." },
  { icon: BarChart3,    color: "from-rose-600 to-pink-500",    border: "border-rose-500/20",    title: "Quality & Compliance AI",   desc: "NABH/JCI quality metrics tracked automatically. Infection surveillance, mortality review, and audit dashboards — always audit-ready." },
  { icon: HeartPulse,   color: "from-amber-600 to-orange-500", border: "border-amber-500/20",   title: "Diagnostic AI Assist",      desc: "AI-assisted screening for radiology, pathology and ECG — flags anomalies before the physician reads, reducing diagnostic errors." },
  { icon: ClipboardList,color: "from-indigo-600 to-blue-500",  border: "border-indigo-500/20",  title: "Physician Productivity",    desc: "AI scribe, smart order sets, and clinical decision support embedded in your EMR workflow — save 2 hours per physician per day." },
];

export default function Solutions() {
  return (
    <section id="solutions" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 50% at 50% 50%,rgba(16,185,129,.06),transparent)" }} />
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass gradient-border text-emerald-400 mb-6">Our Solutions</span>
          <h2 className="text-4xl lg:text-6xl font-black text-white mb-6">AI Across the <span className="shimmer-green">Care Continuum</span></h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">From the ICU to the billing department — purpose-built AI for every part of your hospital.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {solutions.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className={`glass glass-hover rounded-2xl p-6 border ${s.border} group`}>
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <s.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-sm font-bold text-white mb-2">{s.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
