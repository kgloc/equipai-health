"use client";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone } from "lucide-react";
export default function CTA() {
  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 50% at 50% 50%,rgba(16,185,129,.1),transparent)" }} />
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass gradient-border text-emerald-400 mb-8">Get Started</span>
          <h2 className="text-4xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Ready to Transform<br />Your <span className="shimmer-green">Hospital with AI?</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto mb-10">
            See a live demo of your hospital&apos;s data flowing into our AI platform. 30 minutes, no slides, real outcomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="mailto:health@equipai.in" className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:-translate-y-1 transition-all text-base">
              Book Live Demo <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#solutions" className="inline-flex items-center justify-center px-8 py-4 glass text-white font-medium rounded-xl hover:bg-white/10 transition-all hover:-translate-y-1 text-base">View All Solutions</a>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-slate-400 text-sm">
            <a href="mailto:health@equipai.in" className="flex items-center gap-2 hover:text-white transition-colors"><Mail className="w-4 h-4" />health@equipai.in</a>
            <a href="tel:+919999999999" className="flex items-center gap-2 hover:text-white transition-colors"><Phone className="w-4 h-4" />+91 99999 99999</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
