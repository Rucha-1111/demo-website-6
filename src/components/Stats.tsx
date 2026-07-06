/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import * as Icons from "lucide-react";
import { FIRM_STATS, INDUSTRIES_SERVED, OFFICE_LOCATIONS, ACHIEVEMENTS } from "../data";

// Helper component to render dynamic Lucide Icons safely
const DynamicIcon = ({ name, className }: { name: string; className: string }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.HelpCircle className={className} />;
  return <IconComponent className={className} />;
};

export default function Stats() {
  const [activeIndustry, setActiveIndustry] = useState(INDUSTRIES_SERVED[0].code);
  const [clocks, setClocks] = useState<{ [key: string]: string }>({});

  // Dynamic timezone clocks for offices to show global real-time presence
  useEffect(() => {
    const updateClocks = () => {
      const times: { [key: string]: string } = {};
      OFFICE_LOCATIONS.forEach((loc) => {
        let timeZone = "GMT";
        if (loc.timezone === "EST") timeZone = "America/New_York";
        else if (loc.timezone === "SGT") timeZone = "Asia/Singapore";
        else if (loc.timezone === "CET") timeZone = "Europe/Zurich";
        else if (loc.timezone === "GMT") timeZone = "Europe/London";

        const formatter = new Intl.DateTimeFormat("en-US", {
          timeZone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        });
        times[loc.city] = formatter.format(new Date());
      });
      setClocks(times);
    };

    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="credentials" className="relative bg-slate-900 py-20 lg:py-28 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION 1: Firm Stats & Infographics */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs text-amber-500 uppercase tracking-widest">
              Verified Firm Statistics
            </span>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mt-3">
              Trust Built in Numbers
            </h2>
            <div className="h-1 w-12 bg-amber-500 mx-auto mt-4 rounded"></div>
            <p className="font-sans text-slate-400 text-sm mt-4">
              We operate under strict statutory audit frameworks, defending regulatory compliance profiles and capital structures with elite accounting precision.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FIRM_STATS.map((stat) => (
              <div
                key={stat.id}
                className="bg-slate-950/80 rounded-xl p-6 sm:p-8 border border-slate-800 hover:border-amber-500/30 transition-all duration-300 flex flex-col justify-between group"
                id={`stat-card-${stat.id}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 bg-slate-900 rounded-lg group-hover:bg-amber-500/10 group-hover:text-amber-500 transition-colors duration-300 text-slate-400">
                      <DynamicIcon name={stat.icon} className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono tracking-widest text-slate-500 group-hover:text-amber-500/70 uppercase">
                      SEC/IFRS Audited
                    </span>
                  </div>
                  
                  {/* Large Numeric Display */}
                  <div className="flex items-baseline space-x-1">
                    <span className="font-sans font-black text-4xl sm:text-5xl text-white tracking-tight leading-none">
                      {stat.value}
                    </span>
                    <span className="font-sans font-bold text-2xl sm:text-3xl text-amber-500">
                      {stat.suffix}
                    </span>
                  </div>

                  <h3 className="font-sans font-semibold text-sm text-slate-200 mt-4 tracking-wide">
                    {stat.label}
                  </h3>
                </div>

                <p className="font-sans text-slate-400 text-xs mt-3 leading-relaxed border-t border-slate-900 pt-3">
                  {stat.sublabel}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: Industries Served Explorer (Bento Layout) */}
        <div id="industries" className="mb-20 pt-12 border-t border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left side text column */}
            <div className="lg:col-span-5">
              <span className="font-mono text-xs text-amber-500 uppercase tracking-widest">
                Targeted Sector Advisory
              </span>
              <h2 className="font-sans font-bold text-3xl sm:text-4xl tracking-tight text-white mt-3">
                Corporate Domain Expertise
              </h2>
              <p className="font-sans text-slate-400 text-sm mt-4 leading-relaxed">
                Generic solutions do not hold up under international regulatory audits. Our partners specialize in discrete commercial segments, resolving intricate legislative and accounting challenges unique to your sector.
              </p>
              
              {/* Active sector highlights detail panel */}
              {(() => {
                const currentSec = INDUSTRIES_SERVED.find((i) => i.code === activeIndustry);
                return (
                  <div className="mt-8 bg-slate-950 p-6 rounded-lg border border-slate-800/80 animate-fadeIn">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-10 h-10 bg-amber-500/10 rounded flex items-center justify-center text-amber-500">
                        {currentSec && <DynamicIcon name={currentSec.icon} className="w-5 h-5" />}
                      </div>
                      <div>
                        <span className="font-mono text-[10px] tracking-widest text-amber-500 uppercase">Sector Profile</span>
                        <h4 className="font-sans font-bold text-slate-100 text-sm">{currentSec?.name}</h4>
                      </div>
                    </div>
                    <p className="font-sans text-slate-400 text-xs leading-relaxed mb-4">
                      {currentSec?.desc}
                    </p>
                    <div className="flex items-center space-x-2 text-slate-400 text-xs font-mono border-t border-slate-900 pt-3">
                      <span className="text-amber-500">✓</span>
                      <span>Restructuring Risk:</span>
                      <span className="text-slate-200">Regulatory Compliant</span>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Right side interactive industry grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INDUSTRIES_SERVED.map((ind) => (
                <button
                  key={ind.code}
                  onClick={() => setActiveIndustry(ind.code)}
                  className={`p-5 rounded-lg border text-left transition-all duration-300 group cursor-pointer ${
                    activeIndustry === ind.code
                      ? "bg-slate-950 border-amber-500 shadow-lg shadow-amber-500/5 text-white"
                      : "bg-slate-950/40 border-slate-800 hover:border-slate-700 text-slate-300"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className={`p-2 rounded ${
                      activeIndustry === ind.code ? "bg-amber-500/10 text-amber-500" : "bg-slate-900 text-slate-400 group-hover:text-white"
                    }`}>
                      <DynamicIcon name={ind.icon} className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[9px] tracking-widest text-slate-500 uppercase">{ind.code}</span>
                  </div>
                  <h3 className="font-sans font-bold text-xs mt-4 group-hover:text-amber-400 transition-colors">
                    {ind.name}
                  </h3>
                  <p className="font-sans text-slate-400 text-[11px] mt-1 line-clamp-1 leading-normal">
                    {ind.desc}
                  </p>
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* SECTION 3: Timeline & Achievements + Global Offices */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-12 border-t border-slate-800">
          
          {/* Timeline of Achievements */}
          <div>
            <div className="mb-8">
              <span className="font-mono text-xs text-amber-500 uppercase tracking-widest">
                Firm Accreditations
              </span>
              <h3 className="font-sans font-bold text-2xl tracking-tight text-white mt-2">
                Industry Recognitions
              </h3>
            </div>

            <div className="space-y-6 relative before:absolute before:inset-y-0 before:left-3.5 before:w-[1px] before:bg-slate-800">
              {ACHIEVEMENTS.map((ach) => (
                <div key={ach.id} className="relative pl-10 group">
                  {/* Timeline Dot */}
                  <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-amber-500 group-hover:bg-amber-500 transition-colors duration-300 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-900"></div>
                  </div>

                  <div className="bg-slate-950/60 p-5 rounded-lg border border-slate-800/80 hover:border-slate-800 transition-colors">
                    <span className="inline-block font-mono text-xs text-amber-500 font-bold tracking-widest">
                      {ach.year}
                    </span>
                    <h4 className="font-sans font-bold text-slate-200 text-sm mt-1 group-hover:text-white transition-colors">
                      {ach.title}
                    </h4>
                    <span className="block font-sans text-slate-500 text-[10px] uppercase tracking-wide mt-0.5">
                      {ach.organization}
                    </span>
                    <p className="font-sans text-slate-400 text-xs mt-2 leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Global Offices List with Live Timestamps */}
          <div>
            <div className="mb-8">
              <span className="font-mono text-xs text-amber-500 uppercase tracking-widest">
                International Locations
              </span>
              <h3 className="font-sans font-bold text-2xl tracking-tight text-white mt-2">
                Global Operations Desk
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {OFFICE_LOCATIONS.map((office) => (
                <div
                  key={office.city}
                  className="bg-slate-950 p-5 rounded-lg border border-slate-800 hover:border-slate-700/80 transition-all flex flex-col justify-between"
                  id={`office-${office.city.toLowerCase()}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div>
                        <h4 className="font-sans font-bold text-slate-100 text-sm">{office.city}</h4>
                        <span className="font-sans text-slate-500 text-[10px]">{office.country}</span>
                      </div>
                      
                      {/* Interactive dynamic clocks for trust */}
                      <div className="text-right">
                        <span className="inline-block px-1.5 py-0.5 rounded bg-slate-900 text-amber-500 font-mono text-[9px] font-bold tracking-wider">
                          {clocks[office.city] || "--:--:--"}
                        </span>
                        <span className="block font-mono text-[8px] text-slate-600 uppercase tracking-widest mt-0.5">
                          {office.timezone}
                        </span>
                      </div>
                    </div>

                    <p className="font-sans text-slate-400 text-[11px] leading-normal min-h-[34px] border-t border-slate-900/60 pt-2">
                      {office.address}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-900/60 flex flex-col space-y-1 text-[10px] font-mono text-slate-500">
                    <a href={`tel:${office.phone.replace(/\s+/g, '')}`} className="flex items-center space-x-1.5 hover:text-amber-500 transition-colors">
                      <Icons.Phone className="w-3 h-3 text-slate-600" />
                      <span>{office.phone}</span>
                    </a>
                    <a href={`mailto:${office.email}`} className="flex items-center space-x-1.5 hover:text-amber-500 transition-colors">
                      <Icons.Mail className="w-3 h-3 text-slate-600" />
                      <span>{office.email}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
