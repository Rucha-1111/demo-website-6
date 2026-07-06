/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowRight, ShieldCheck, Scale, Award, TrendingUp } from "lucide-react";

interface HeroProps {
  onNavigate: (section: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[95vh] flex items-center justify-center bg-slate-950 pt-24 overflow-hidden border-b border-slate-900"
    >
      {/* Background Decorative Gradients - No AI-slop graphics, just pure elegant spatial visual lighting */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/5 right-1/10 w-80 h-80 bg-slate-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0)_0%,rgba(2,6,23,0.85)_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 md:py-20 flex flex-col items-center text-center">
        {/* Quality Badge / Regulatory Standard Status */}
        <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800/80 mb-6 sm:mb-8 shadow-inner animate-pulse">
          <ShieldCheck className="w-4 h-4 text-amber-500" />
          <span className="font-mono text-[10px] tracking-widest text-slate-300 uppercase">
            Statutory & Regulatory Oversight Assured
          </span>
        </div>

        {/* Big Display Headline */}
        <h1 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight text-white max-w-4xl leading-[1.1] mb-6">
          Absolute Financial Integrity. <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">
            Engineered for Enterprise Trust.
          </span>
        </h1>

        {/* Clear Professional Value Subtitle */}
        <p className="font-sans text-slate-400 text-base sm:text-lg md:text-xl max-w-2xl font-light leading-relaxed mb-10">
          Vanguard delivers elite forensic auditing, complex international tax restructuring, and meticulous corporate advisory. We convert regulatory complexity into sustainable commercial advantage.
        </p>

        {/* Hero Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 w-full max-w-md px-4">
          <button
            onClick={() => onNavigate("estimator")}
            className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-sans text-xs font-semibold tracking-wider uppercase rounded shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 transition-all duration-300 cursor-pointer text-center flex items-center justify-center gap-2 group"
          >
            <span>Run Tax Savings Calculator</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => onNavigate("services")}
            className="w-full sm:w-auto px-6 py-3.5 bg-slate-900 hover:bg-slate-850 text-slate-200 hover:text-white font-sans text-xs font-semibold tracking-wider uppercase rounded border border-slate-800 hover:border-slate-700 transition-all duration-300 cursor-pointer text-center"
          >
            Review Audit & Advisory Scope
          </button>
        </div>

        {/* Trust pillars with dynamic visual grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 w-full max-w-4xl pt-10 border-t border-slate-900">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center space-x-2 text-slate-300 mb-1">
              <Scale className="w-4 h-4 text-amber-500" />
              <span className="font-mono text-[10px] tracking-wider uppercase text-slate-400">Governance</span>
            </div>
            <p className="font-sans text-sm text-slate-300 font-medium">SOX & IFRS Guarded</p>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center space-x-2 text-slate-300 mb-1">
              <Award className="w-4 h-4 text-amber-500" />
              <span className="font-mono text-[10px] tracking-wider uppercase text-slate-400">Credentials</span>
            </div>
            <p className="font-sans text-sm text-slate-300 font-medium">Licensed FCA Partners</p>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center space-x-2 text-slate-300 mb-1">
              <TrendingUp className="w-4 h-4 text-amber-500" />
              <span className="font-mono text-[10px] tracking-wider uppercase text-slate-400">Track Record</span>
            </div>
            <p className="font-sans text-sm text-slate-300 font-medium">Clean Audit Opinions</p>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center space-x-2 text-slate-300 mb-1">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span className="font-mono text-[10px] tracking-wider uppercase text-slate-400">Compliance</span>
            </div>
            <p className="font-sans text-sm text-slate-300 font-medium">99.4% Tax Defensibility</p>
          </div>
        </div>
      </div>
    </section>
  );
}
