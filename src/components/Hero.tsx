"use client";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Heart, Activity, Users, AlertCircle, CheckCircle2, Clock } from "lucide-react";

const vitals = [
  { label: "ICU Occupancy",    value: "78%",   color: "text-amber-400",   bar: 78  },
  { label: "OT Utilization",   value: "91%",   color: "text-emerald-400", bar: 91  },
  { label: "ER Wait Time",     value: "14 min",color: "text-blue-400",    bar: 46  },
  { label: "Bed Availability", value: "23 / 120", color: "text-violet-400", bar: 19 },
];

const alerts = [
  { icon: AlertCircle, msg: "Patient #4821 — sepsis risk score 87", level: "warn", time: "12s" },
  { icon: CheckCircle2,msg: "OT 3 cleaned & ready ahead of schedule", level: "good", time: "2m" },
  { icon: Clock,       msg: "Dr. Sharma schedule optimised — 3 slots freed", level: "info", time: "5m" },
];

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center" id="hero">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0 hero-glow" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-700/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-teal-700/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "2s" }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-[72px] pb-8 grid lg:grid-cols-2 gap-10 items-center h-full">
        {/* Left */}
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass gradient-border mb-5">
            <Heart className="w-3.5 h-3.5 text-emerald-400 animate-heartbeat" />
            <span className="text-xs font-medium text-slate-300 tracking-wider uppercase">AI for Healthcare Ops</span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <h1 className="text-4xl lg:text-5xl font-black leading-[1.08] tracking-tight text-white mb-1">Smarter Care,</h1>
            <h1 className="text-4xl lg:text-5xl font-black leading-[1.08] tracking-tight mb-1">
              <span className="shimmer-green">Leaner Ops,</span>
            </h1>
            <h1 className="text-4xl lg:text-5xl font-black leading-[1.08] tracking-tight text-white mb-4">
              Better <span className="text-emerald-400">Outcomes</span>
            </h1>
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            className="text-sm text-slate-400 leading-relaxed max-w-lg mb-5">
            Deploy AI across your hospital — predict patient risk, optimise bed flow, automate admin,
            and get real-time ops dashboards that give leadership complete visibility.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-3 mb-5">
            <a href="#contact" className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-1 transition-all duration-200 text-sm">
              Book a Demo <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#solutions" className="flex items-center gap-2 px-6 py-3 glass text-white font-medium rounded-xl hover:bg-white/10 transition-all hover:-translate-y-1 text-sm">
              Explore Solutions
            </a>
          </motion.div>

          {/* KPI pills */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="flex flex-wrap gap-3">
            {[
              { icon: Activity, val: "35%", label: "Readmission reduction", c: "emerald" },
              { icon: Users,    val: "2.1x", label: "Staff efficiency gain", c: "blue" },
              { icon: Heart,    val: "98%",  label: "Patient satisfaction",  c: "violet" },
            ].map((k, i) => (
              <div key={i} className="glass rounded-xl px-4 py-3 flex items-center gap-3">
                <k.icon className={`w-4 h-4 ${k.c === "emerald" ? "text-emerald-400" : k.c === "blue" ? "text-blue-400" : "text-violet-400"}`} />
                <div>
                  <div className={`text-xl font-black ${k.c === "emerald" ? "text-emerald-400" : k.c === "blue" ? "text-blue-400" : "text-violet-400"}`}>{k.val}</div>
                  <div className="text-xs text-slate-500">{k.label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — Live Hospital Dashboard */}
        <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden lg:block">
          <div className="glass gradient-border rounded-2xl overflow-hidden shadow-2xl shadow-emerald-500/10">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/5 bg-black/20">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              </div>
              <span className="text-xs text-slate-500 font-mono">EquipAI Hospital Command Centre</span>
              <span className="text-xs text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />LIVE
              </span>
            </div>

            {/* Vitals grid */}
            <div className="p-3 grid grid-cols-2 gap-2">
              {vitals.map((v, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.1 }}
                  className="glass rounded-xl p-2.5">
                  <div className="text-[10px] text-slate-500 mb-0.5">{v.label}</div>
                  <div className={`text-base font-black ${v.color} mb-1.5`}>{v.value}</div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${v.bar}%` }} transition={{ delay: 1 + i * 0.1, duration: 0.8 }}
                      className={`h-full rounded-full ${v.color.replace("text-", "bg-")}`} />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* ECG line */}
            <div className="px-4 pb-1">
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[10px] text-slate-500">Patient Risk Monitor — Real-time</span>
                <span className="text-emerald-400 text-[10px] flex items-center gap-1"><Activity className="w-3 h-3" />72 bpm</span>
              </div>
              <svg viewBox="0 0 320 40" className="w-full h-9" fill="none">
                <defs>
                  <linearGradient id="ecg" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.3"/>
                    <stop offset="50%" stopColor="#10b981" stopOpacity="1"/>
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.3"/>
                  </linearGradient>
                </defs>
                <motion.path
                  d="M0 26 L40 26 L50 26 L55 6 L60 36 L65 16 L70 26 L120 26 L130 26 L135 6 L140 36 L145 16 L150 26 L200 26 L205 26 L210 6 L215 36 L220 16 L225 26 L280 26 L285 26 L290 6 L295 36 L300 16 L305 26 L320 26"
                  stroke="url(#ecg)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 0.8 }}
                />
              </svg>
            </div>

            {/* AI Alerts */}
            <div className="px-4 py-2 border-t border-white/5 space-y-1.5">
              <div className="text-[10px] text-slate-500 mb-1 font-medium">AI Clinical Alerts</div>
              {alerts.map((a, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 + i * 0.15 }}
                  className="flex items-center gap-2.5 glass rounded-lg px-3 py-1.5">
                  <a.icon className={`w-3 h-3 flex-shrink-0 ${a.level === "warn" ? "text-amber-400" : a.level === "good" ? "text-emerald-400" : "text-blue-400"}`} />
                  <span className="text-xs text-slate-300 flex-1">{a.msg}</span>
                  <span className="text-[9px] text-slate-600">{a.time}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
