/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ShieldCheck, Scale, Award, Database, Check, ArrowUpRight, TrendingUp } from "lucide-react";
import { SERVICES } from "../data";

interface ServicesProps {
  onNavigateToEstimator: () => void;
}

export default function Services({ onNavigateToEstimator }: ServicesProps) {
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id);

  const currentService = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];

  const categoryIcons: { [key: string]: any } = {
    audit: ShieldCheck,
    tax: Scale,
    advisory: Award,
    compliance: Database,
  };

  const IconComponent = categoryIcons[currentService.category] || ShieldCheck;

  return (
    <section id="services" className="relative bg-slate-950 py-20 lg:py-28 text-white border-b border-slate-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(217,119,6,0.02)_0%,transparent_50%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
          <span className="font-mono text-xs text-amber-500 uppercase tracking-widest">
            Corporate Expertise Portfolio
          </span>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mt-3">
            Core Auditing & Advisory Capabilities
          </h2>
          <div className="h-1 w-12 bg-amber-500 mx-auto mt-4 rounded"></div>
          <p className="font-sans text-slate-400 text-sm mt-4">
            We provide deep financial stewardship, combining strict statutory discipline with creative commercial modeling to deliver bulletproof capital structures.
          </p>
        </div>

        {/* Interactive Master-Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Vertical Selection Tabs */}
          <div className="lg:col-span-5 space-y-4">
            <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500 mb-2 pl-1">
              Select Advisory Practice Area
            </span>
            {SERVICES.map((srv) => {
              const SrvIcon = categoryIcons[srv.category] || ShieldCheck;
              const isSelected = srv.id === selectedServiceId;

              return (
                <button
                  key={srv.id}
                  onClick={() => setSelectedServiceId(srv.id)}
                  className={`w-full p-5 rounded-lg text-left transition-all duration-300 border cursor-pointer ${
                    isSelected
                      ? "bg-slate-900 border-amber-500/80 shadow-md shadow-amber-500/5 text-white"
                      : "bg-slate-950/40 border-slate-900 hover:bg-slate-900/30 hover:border-slate-800 text-slate-400"
                  }`}
                  id={`service-tab-${srv.id}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-2.5 rounded-md transition-colors ${
                      isSelected ? "bg-amber-500/10 text-amber-500" : "bg-slate-900 text-slate-500"
                    }`}>
                      <SrvIcon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-sans font-bold text-sm tracking-wide ${
                        isSelected ? "text-amber-400" : "text-slate-200"
                      }`}>
                        {srv.title}
                      </h3>
                      <p className="font-sans text-[11px] text-slate-500 mt-1 line-clamp-1 leading-normal">
                        {srv.shortDesc}
                      </p>
                    </div>
                    {isSelected && (
                      <span className="text-amber-500 text-xs font-mono font-semibold animate-pulse">
                        Active
                      </span>
                    )}
                  </div>
                </button>
              );
            })}

            {/* Quick Note about customized engagements */}
            <div className="p-5 bg-slate-900/50 rounded-lg border border-slate-900 text-center lg:text-left">
              <h4 className="font-sans font-semibold text-xs text-slate-300">Custom Engagement Scopes</h4>
              <p className="font-sans text-[11px] text-slate-500 mt-1 leading-normal">
                Need a blended team of forensic accountants and corporate tax structuralists? We customize team allocations to address special situations.
              </p>
              <button
                onClick={onNavigateToEstimator}
                className="mt-3 inline-flex items-center space-x-1.5 font-mono text-[10px] text-amber-500 hover:text-amber-400 font-bold uppercase tracking-wider"
              >
                <span>Calculate Engagement Savings</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Right Column: Deep-Dive Details Panel */}
          <div className="lg:col-span-7 bg-slate-900/80 rounded-xl p-6 sm:p-8 lg:p-10 border border-slate-800/80 shadow-xl min-h-[500px] flex flex-col justify-between">
            <div className="animate-fadeIn">
              
              {/* Top Banner / Performance Metrics */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-amber-500/10 text-amber-500 rounded-lg">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] tracking-widest text-slate-500 uppercase">
                      Practice Division
                    </span>
                    <h3 className="font-sans font-bold text-lg sm:text-xl text-white">
                      {currentService.title}
                    </h3>
                  </div>
                </div>

                <div className="bg-slate-950 px-4 py-2 rounded border border-slate-800 flex items-center space-x-2">
                  <TrendingUp className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                  <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                    Verified Outcomes
                  </span>
                </div>
              </div>

              {/* Rich Body Content */}
              <div className="py-6 sm:py-8 space-y-6">
                <div>
                  <h4 className="font-sans font-semibold text-xs text-amber-400 uppercase tracking-widest mb-2.5">
                    Strategic Scope
                  </h4>
                  <p className="font-sans text-slate-300 text-sm leading-relaxed">
                    {currentService.longDesc}
                  </p>
                </div>

                <div>
                  <h4 className="font-sans font-semibold text-xs text-amber-400 uppercase tracking-widest mb-3">
                    Deliverables & Audit Checkpoints
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {currentService.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <div className="mt-0.5 p-0.5 bg-slate-800 rounded text-amber-500 shrink-0">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="font-sans text-slate-300 text-xs leading-normal">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Footer Section: Verified Results & Action */}
            <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
              <div className="text-center sm:text-left">
                <span className="font-mono text-[9px] text-slate-500 uppercase tracking-wider block">
                  Auditable Success Metric
                </span>
                <span className="font-sans text-xs font-semibold text-white">
                  {currentService.metrics}
                </span>
              </div>

              <button
                onClick={onNavigateToEstimator}
                className="w-full sm:w-auto px-5 py-2.5 bg-slate-950 border border-slate-800 hover:border-amber-500 hover:text-white text-slate-300 rounded font-sans text-[11px] font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2"
              >
                <span>Access Interactive Estimator</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
