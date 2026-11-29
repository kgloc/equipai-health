"use client";
import { motion } from "framer-motion";
import { Heart, Brain, Baby, Stethoscope, Bone, Eye, Pill, Ambulance } from "lucide-react";
const specialties = [
  { icon: Heart,       title: "Cardiology",       desc: "Cardiac risk stratification, ECG AI, heart failure readmission prediction." },
  { icon: Brain,       title: "Neurology",         desc: "Stroke pathway optimisation, neuro ICU monitoring, outcome prediction." },
  { icon: Baby,        title: "Obstetrics",        desc: "High-risk pregnancy monitoring, NICU capacity planning, birth outcome AI." },
  { icon: Stethoscope, title: "Emergency & Trauma",desc: "ER triage AI, trauma bay readiness, surge prediction, ambulance dispatch." },
  { icon: Bone,        title: "Orthopaedics",      desc: "OT scheduling optimisation, implant inventory AI, post-op rehab prediction." },
  { icon: Eye,         title: "Ophthalmology",     desc: "Diabetic retinopathy screening AI, cataract volume forecasting." },
  { icon: Pill,        title: "Pharmacy & Ops",    desc: "Drug consumption forecasting, stockout prevention, clinical pharmacology AI." },
  { icon: Ambulance,   title: "Critical Care",     desc: "ICU deterioration alerts, ventilator weaning prediction, length-of-stay AI." },
];
export default function Specialties() {
  return (
    <section id="specialties" className="relative py-28">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass gradient-border text-teal-400 mb-6">Clinical Depth</span>
          <h2 className="text-4xl lg:text-6xl font-black text-white mb-6">AI for Every <span className="shimmer-green">Specialty</span></h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">Not generic AI — specialty-trained models built with clinical workflows in mind.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {specialties.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="glass glass-hover rounded-2xl p-6 group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <s.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-white text-sm">{s.title}</h3>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
