/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Calculator as CalcIcon, Percent, AlertTriangle, ShieldCheck, CheckCircle2, RefreshCw, Send } from "lucide-react";
import { INDUSTRIES_SERVED } from "../data";

interface CalculatorProps {
  onApplyEstimates: (data: {
    industry: string;
    revenue: number;
    taxPaid: number;
    savings: number;
    risk: string;
  }) => void;
}

export default function Calculator({ onApplyEstimates }: CalculatorProps) {
  const [selectedIndustry, setSelectedIndustry] = useState("TECH");
  const [revenue, setRevenue] = useState(15000000); // Default $15M
  const [taxPaid, setTaxPaid] = useState(2800000); // Default $2.8M
  const [complianceLevel, setComplianceLevel] = useState("minor-gaps"); // no-audit-trails, minor-gaps, robust

  // Calculated Results State
  const [savings, setSavings] = useState(0);
  const [complianceRating, setComplianceRating] = useState(0);
  const [riskScore, setRiskScore] = useState<"Low" | "Moderate" | "Action Required">("Moderate");
  const [advisoryText, setAdvisoryText] = useState("");
  const [isCalculating, setIsCalculating] = useState(false);

  // Auto-estimate current tax paid if the revenue changes to keep UI friendly
  useEffect(() => {
    // Sector-specific average tax rate estimate
    let rate = 0.20;
    if (selectedIndustry === "FS") rate = 0.24;
    else if (selectedIndustry === "TECH") rate = 0.17;
    else if (selectedIndustry === "RE") rate = 0.26;
    else if (selectedIndustry === "MFG") rate = 0.22;
    else if (selectedIndustry === "HEALTH") rate = 0.19;
    else if (selectedIndustry === "UHNW") rate = 0.28;

    setTaxPaid(Math.round(revenue * rate));
  }, [revenue, selectedIndustry]);

  // Handle actual calculations
  const runCalculation = () => {
    setIsCalculating(true);
    setTimeout(() => {
      // Savings logic: Vanguard improves tax efficiency by an average of 18% within statutory laws.
      // Tech sector gets higher R&D benefits, UHNW gets estate structuring offsets.
      let savingsMultiplier = 0.18;
      if (selectedIndustry === "TECH") savingsMultiplier = 0.22; // R&D credits focus
      else if (selectedIndustry === "UHNW") savingsMultiplier = 0.25; // Trust optimization
      else if (selectedIndustry === "FS") savingsMultiplier = 0.14; // Complex regulatory limit
      
      const estimatedSavings = Math.round(taxPaid * savingsMultiplier);

      // Compliance Rating (starts at 95)
      let rating = 95;
      if (complianceLevel === "no-audit-trails") {
        rating -= 50;
      } else if (complianceLevel === "minor-gaps") {
        rating -= 20;
      }

      // Adjust compliance based on industry volatility (finance is high risk)
      if (selectedIndustry === "FS" && complianceLevel !== "robust") {
        rating -= 10;
      }

      // Risk score classification
      let risk: "Low" | "Moderate" | "Action Required" = "Moderate";
      if (rating >= 80) risk = "Low";
      else if (rating < 60) risk = "Action Required";

      // Tailored advisory texts
      let advice = "";
      if (risk === "Action Required") {
        advice = `Critical structural vulnerability detected under local and Pillar Two treaty rules. We highly advise setting up a Transfer Pricing verification session within the current quarter.`;
      } else if (risk === "Moderate") {
        advice = `Your tax framework is functional but leaking substantial capital through passive statutory reporting. Setting up R&D Tax credit pipelines or structured capital gains offsets could save up to ${formatCurrency(estimatedSavings)}.`;
      } else {
        advice = `Your compliance foundations are excellent. Our advisory can focus on sovereign asset protections and proactive cross-border entity routing to secure long-term capital efficiency.`;
      }

      setSavings(estimatedSavings);
      setComplianceRating(Math.max(10, Math.min(100, rating)));
      setRiskScore(risk);
      setAdvisoryText(advice);
      setIsCalculating(false);
    }, 600);
  };

  // Run calculation on initial render and input changes
  useEffect(() => {
    runCalculation();
  }, [selectedIndustry, revenue, taxPaid, complianceLevel]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleApply = () => {
    onApplyEstimates({
      industry: selectedIndustry,
      revenue,
      taxPaid,
      savings,
      risk: riskScore,
    });
  };

  return (
    <section id="estimator" className="relative bg-slate-900 py-20 lg:py-28 text-white border-b border-slate-800">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.02)_0%,transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="font-mono text-xs text-amber-500 uppercase tracking-widest">
            Interactive Advisory Tool
          </span>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mt-3">
            Corporate Tax & Advisory Savings Estimator
          </h2>
          <div className="h-1 w-12 bg-amber-500 mx-auto mt-4 rounded"></div>
          <p className="font-sans text-slate-400 text-sm mt-4">
            Input your entity's core metrics below. Our certified accounting algorithm models potential statutory relief, analyzes tax structural leakage, and evaluates audit compliance risk.
          </p>
        </div>

        {/* Calculator Widget Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Input Forms */}
          <div className="lg:col-span-6 bg-slate-950 p-6 sm:p-8 rounded-xl border border-slate-800 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center space-x-3 pb-4 border-b border-slate-900">
                <CalcIcon className="w-5 h-5 text-amber-500" />
                <h3 className="font-sans font-bold text-slate-100 text-base">Model Entity Attributes</h3>
              </div>

              {/* Industry Select */}
              <div>
                <label className="block font-sans text-xs font-medium text-slate-400 uppercase tracking-wide mb-2.5">
                  Corporate Sector Vertical
                </label>
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-4 py-2.5 text-slate-200 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                >
                  {INDUSTRIES_SERVED.map((ind) => (
                    <option key={ind.code} value={ind.code}>
                      {ind.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Revenue Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block font-sans text-xs font-medium text-slate-400 uppercase tracking-wide">
                    Estimated Annual Revenue
                  </label>
                  <span className="font-mono text-xs font-bold text-amber-500">
                    {formatCurrency(revenue)}
                  </span>
                </div>
                <input
                  type="range"
                  min={1000000}
                  max={100000000}
                  step={1000000}
                  value={revenue}
                  onChange={(e) => setRevenue(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer bg-slate-800 h-1.5 rounded-lg appearance-none"
                />
                <div className="flex justify-between text-[9px] font-mono text-slate-600 mt-1">
                  <span>$1M</span>
                  <span>$25M</span>
                  <span>$50M</span>
                  <span>$75M</span>
                  <span>$100M+</span>
                </div>
              </div>

              {/* Current Tax Paid */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block font-sans text-xs font-medium text-slate-400 uppercase tracking-wide">
                    Approximate Current Annual Tax Paid
                  </label>
                  <span className="font-mono text-xs font-bold text-slate-300">
                    {formatCurrency(taxPaid)}
                  </span>
                </div>
                <input
                  type="range"
                  min={100000}
                  max={Math.round(revenue * 0.4)}
                  step={50000}
                  value={taxPaid}
                  onChange={(e) => setTaxPaid(Number(e.target.value))}
                  className="w-full accent-slate-400 cursor-pointer bg-slate-800 h-1.5 rounded-lg appearance-none"
                />
                <div className="flex justify-between text-[9px] font-mono text-slate-600 mt-1">
                  <span>$100K</span>
                  <span>Max Estimated (40% EBITDA)</span>
                </div>
              </div>

              {/* Compliance / Document Status */}
              <div>
                <label className="block font-sans text-xs font-medium text-slate-400 uppercase tracking-wide mb-2.5">
                  Existing Audit Trail & Document Readiness
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setComplianceLevel("robust")}
                    className={`px-3 py-2.5 rounded border text-center font-sans text-xs font-medium transition-all cursor-pointer ${
                      complianceLevel === "robust"
                        ? "bg-amber-500/10 border-amber-500 text-amber-400 font-semibold"
                        : "bg-slate-900 border-slate-800/80 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    Robust Trails
                  </button>
                  <button
                    type="button"
                    onClick={() => setComplianceLevel("minor-gaps")}
                    className={`px-3 py-2.5 rounded border text-center font-sans text-xs font-medium transition-all cursor-pointer ${
                      complianceLevel === "minor-gaps"
                        ? "bg-amber-500/10 border-amber-500 text-amber-400 font-semibold"
                        : "bg-slate-900 border-slate-800/80 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    Minor Gaps
                  </button>
                  <button
                    type="button"
                    onClick={() => setComplianceLevel("no-audit-trails")}
                    className={`px-3 py-2.5 rounded border text-center font-sans text-xs font-medium transition-all cursor-pointer ${
                      complianceLevel === "no-audit-trails"
                        ? "bg-red-500/10 border-red-500/40 text-red-400 font-semibold"
                        : "bg-slate-900 border-slate-800/80 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    No Audit Docs
                  </button>
                </div>
              </div>
            </div>

            {/* Quick action info */}
            <div className="mt-8 pt-4 border-t border-slate-900 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span className="flex items-center gap-1.5">
                <RefreshCw className={`w-3.5 h-3.5 text-amber-500 ${isCalculating ? "animate-spin" : ""}`} />
                <span>Calculates Instantly</span>
              </span>
              <span>Values in USD</span>
            </div>
          </div>

          {/* Right Column: Dynamic Output Display */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden">
            
            {/* Visual Glassmorphic glow background */}
            <div className="absolute -top-1/4 -right-1/4 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

            <div>
              {/* Header metrics */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <span className="font-mono text-[10px] tracking-widest text-slate-500 uppercase">
                  Vanguard Modeling Ledger
                </span>
                <span className="font-mono text-[9px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded uppercase font-semibold">
                  Secure Protocol
                </span>
              </div>

              {/* Savings display card (Big Hero Stat) */}
              <div className="py-6 border-b border-slate-800/60 text-center sm:text-left">
                <span className="font-mono text-xs text-amber-500 uppercase tracking-widest block mb-1">
                  Estimated Structural Tax Savings
                </span>
                <div className="flex items-baseline justify-center sm:justify-start space-x-2">
                  <span className="font-sans font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none">
                    {formatCurrency(savings)}
                  </span>
                  <span className="font-sans text-slate-500 text-xs uppercase font-medium">
                    / Annualized
                  </span>
                </div>
                <p className="font-sans text-slate-400 text-xs mt-2.5 leading-normal max-w-md">
                  Estimated direct capital preservation from proactive transfer-pricing alignment, corporate tax consolidation, and licensed R&D tax claims.
                </p>
              </div>

              {/* Sub-metrics grid (Compliance and risk score) */}
              <div className="grid grid-cols-2 gap-4 py-6 border-b border-slate-800/60">
                <div>
                  <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider block mb-1">
                    Compliance Security Rate
                  </span>
                  <div className="flex items-center space-x-2">
                    <Percent className="w-4 h-4 text-amber-500" />
                    <span className="font-sans font-bold text-lg text-slate-200">
                      {complianceRating}%
                    </span>
                  </div>
                </div>

                <div>
                  <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider block mb-1">
                    Defensibility Status
                  </span>
                  <div className="flex items-center space-x-2">
                    {riskScore === "Low" ? (
                      <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    ) : riskScore === "Moderate" ? (
                      <CheckCircle2 className="w-4 h-4 text-amber-400" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                    )}
                    <span
                      className={`font-sans font-bold text-sm uppercase ${
                        riskScore === "Low"
                          ? "text-emerald-400"
                          : riskScore === "Moderate"
                          ? "text-amber-400"
                          : "text-red-400"
                      }`}
                    >
                      {riskScore}
                    </span>
                  </div>
                </div>
              </div>

              {/* Tailored Action advice */}
              <div className="py-6">
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider block mb-2">
                  Partner Advisory Assessment
                </span>
                <p className="font-sans text-slate-300 text-xs leading-relaxed italic bg-slate-950/40 p-4 rounded-lg border border-slate-800/60">
                  "{advisoryText}"
                </p>
              </div>
            </div>

            {/* Application button - passes state to parent */}
            <button
              onClick={handleApply}
              className="w-full mt-4 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-sans text-xs font-bold tracking-wider uppercase rounded shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 group"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Apply Calculations to Consult Sheet</span>
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
