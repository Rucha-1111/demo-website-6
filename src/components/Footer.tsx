/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Landmark, ArrowRight, Shield, Globe, Landmark as Bank, Check, HelpCircle } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 font-sans text-xs border-t border-slate-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core footer columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white font-bold">
                <Landmark className="w-4 h-4" />
              </div>
              <span className="font-sans font-bold tracking-wider text-base text-white uppercase leading-none">
                Vanguard
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-500 max-w-sm">
              Vanguard Partners Ltd is a registered firm of Chartered Accountants, licensed and regulated by the Financial Reporting Council (FRC) and the Institute of Chartered Accountants (ICA). Est. 1998.
            </p>
            <div className="flex items-center space-x-2 text-[10px] text-slate-500 font-mono">
              <Shield className="w-3.5 h-3.5 text-amber-500/80" />
              <span>FRC Registered Firm #V-740219</span>
            </div>
          </div>

          {/* Links 1: Practice Areas */}
          <div className="lg:col-span-2.5 space-y-3">
            <h4 className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold">Practice Divisions</h4>
            <ul className="space-y-2 text-[11px] text-slate-400">
              <li><a href="#services" className="hover:text-amber-500 transition-colors">Forensic & Statutory Audit</a></li>
              <li><a href="#services" className="hover:text-amber-500 transition-colors">Strategic Corporate Taxation</a></li>
              <li><a href="#services" className="hover:text-amber-500 transition-colors">M&A Due Diligence</a></li>
              <li><a href="#services" className="hover:text-amber-500 transition-colors">Capital Gains Structuring</a></li>
              <li><a href="#services" className="hover:text-amber-500 transition-colors">ESG Disclosures Audit</a></li>
            </ul>
          </div>

          {/* Links 2: Firm Info */}
          <div className="lg:col-span-2.5 space-y-3">
            <h4 className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold">Firm Governance</h4>
            <ul className="space-y-2 text-[11px] text-slate-400">
              <li><a href="#credentials" className="hover:text-amber-500 transition-colors">Sovereign Credentials</a></li>
              <li><a href="#partners" className="hover:text-amber-500 transition-colors">Fiduciary Partners</a></li>
              <li><a href="#insights" className="hover:text-amber-500 transition-colors">Briefings & Intelligence</a></li>
              <li><a href="#credentials" className="hover:text-amber-500 transition-colors">Global Offices</a></li>
              <li><a href="#contact" className="hover:text-amber-500 transition-colors">Disputes & Complaints</a></li>
            </ul>
          </div>

          {/* Newsletter Input Box */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold">Tax Regulatory Alerts</h4>
            <p className="text-[11px] text-slate-500 leading-normal">
              Subscribe to our weekly international tax and regulatory update alerts. Pure intelligence, zero advertising.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="relative mt-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="enter.director@email.com"
                  className="w-full bg-slate-900 border border-slate-800 rounded pl-3 pr-10 py-2 text-[10px] text-slate-300 placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-colors font-sans"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-2.5 bg-amber-500 text-slate-950 font-semibold rounded text-[10px] hover:bg-amber-600 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ArrowRight className="w-3 h-3" />
                </button>
              </form>
            ) : (
              <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded text-[10px] text-emerald-400 flex items-center gap-1.5 animate-fadeIn">
                <Check className="w-3.5 h-3.5" />
                <span>Subscription verified. Welcome aboard.</span>
              </div>
            )}
          </div>

        </div>

        {/* Lower regulatory / copyright info */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] text-slate-500 font-mono">
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2">
            <span>© 2026 Vanguard Chartered Accountants. All rights reserved.</span>
            <a href="#contact" className="hover:text-amber-500 transition-colors">Privacy Policy</a>
            <a href="#contact" className="hover:text-amber-500 transition-colors">Engagement Terms</a>
            <a href="#contact" className="hover:text-amber-500 transition-colors">Sovereign Disclaimers</a>
          </div>

          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-slate-700" />
              <span>London · New York · Singapore · Zurich</span>
            </span>
          </div>

        </div>

        {/* Extra disclaimer block to seal complete professional trust */}
        <div className="mt-6 pt-4 border-t border-slate-900/40 text-center text-[9px] text-slate-600 leading-normal max-w-4xl mx-auto">
          Liability limited by a scheme approved under Professional Standards Legislation. Member of the Forum of Firms. All services are subject to full anti-money laundering (AML) identification clearances before formal engagement initiation.
        </div>

      </div>
    </footer>
  );
}
