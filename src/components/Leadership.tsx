/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Mail, Linkedin, Award, Compass, BookOpen, Users } from "lucide-react";
import { TEAM_MEMBERS } from "../data";

export default function Leadership() {
  const [activePartnerId, setActivePartnerId] = useState<string | null>(TEAM_MEMBERS[0].id);

  return (
    <section id="partners" className="relative bg-slate-950 py-20 lg:py-28 text-white border-b border-slate-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.01)_0%,transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
          <span className="font-mono text-xs text-amber-500 uppercase tracking-widest">
            Licensed Partners & Directors
          </span>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mt-3">
            Fiduciary Leadership Team
          </h2>
          <div className="h-1 w-12 bg-amber-500 mx-auto mt-4 rounded"></div>
          <p className="font-sans text-slate-400 text-sm mt-4">
            Meet the senior partners directing Vanguard's global practices. Every partner represents decades of advisory tenure, steering enterprise boards through critical regulatory milestones.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((partner) => {
            const isActive = activePartnerId === partner.id;

            // Generate initials for the luxury card portrait
            const initials = partner.name
              .split(" ")
              .filter((n) => !n.startsWith("Sir") && !n.startsWith("Dr."))
              .map((n) => n[0])
              .join("")
              .substring(0, 2);

            return (
              <div
                key={partner.id}
                onClick={() => setActivePartnerId(isActive ? null : partner.id)}
                className={`bg-slate-900 border rounded-xl p-6 transition-all duration-300 flex flex-col justify-between cursor-pointer group ${
                  isActive
                    ? "border-amber-500 shadow-lg shadow-amber-500/5 ring-1 ring-amber-500/20"
                    : "border-slate-800 hover:border-slate-700 hover:shadow-md"
                }`}
                id={`partner-card-${partner.id}`}
              >
                <div>
                  {/* Luxury Monogram Card Portrait */}
                  <div className="relative w-full aspect-square bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-center overflow-hidden mb-6 group-hover:border-amber-500/40 transition-colors duration-300">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.06)_0%,transparent_75%)]" />
                    
                    {/* Visual Gold Lines */}
                    <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-slate-800 group-hover:border-amber-500/55 transition-colors" />
                    <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-slate-800 group-hover:border-amber-500/55 transition-colors" />

                    <div className="text-center relative z-10 flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-800/85 flex items-center justify-center text-amber-500 font-serif text-xl font-bold tracking-widest shadow-md shadow-slate-950/80 mb-2">
                        {initials}
                      </div>
                      <span className="font-mono text-[9px] tracking-widest text-slate-500 uppercase">
                        Vanguard Partner
                      </span>
                    </div>

                    {/* Quality Stamp Badge */}
                    <div className="absolute bottom-3 left-3 flex items-center space-x-1 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800/60 text-[8px] text-slate-400 font-mono">
                      <Award className="w-2.5 h-2.5 text-amber-500" />
                      <span>{partner.qualification.split(",")[0]}</span>
                    </div>
                  </div>

                  {/* Partner Identity */}
                  <div>
                    <h3 className="font-sans font-bold text-base text-white group-hover:text-amber-400 transition-colors leading-tight">
                      {partner.name}
                    </h3>
                    <p className="font-mono text-[10px] text-amber-500 uppercase tracking-widest mt-1">
                      {partner.role}
                    </p>
                    <span className="block font-sans text-slate-500 text-[11px] font-medium mt-0.5">
                      {partner.qualification}
                    </span>
                  </div>

                  {/* Specializations pills */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {partner.specialization.map((spec, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400 font-sans text-[9px]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bio / Detail section (Collapsible state triggers) */}
                <div className="mt-6 pt-4 border-t border-slate-850">
                  <p className="font-sans text-slate-400 text-xs leading-relaxed line-clamp-3">
                    {partner.bio}
                  </p>

                  <div className="flex items-center space-x-3 mt-4 text-slate-500">
                    <a
                      href={`mailto:${partner.email}`}
                      className="p-1.5 rounded bg-slate-950 border border-slate-805 hover:border-amber-500/50 hover:text-amber-400 transition-colors cursor-pointer"
                      title={`Email ${partner.name}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={partner.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded bg-slate-950 border border-slate-805 hover:border-amber-500/50 hover:text-amber-400 transition-colors cursor-pointer"
                      title="LinkedIn Corporate Profile"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                    </a>
                    <span className="font-mono text-[9px] text-slate-600 uppercase ml-auto">
                      Credentials OK
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Partnership Ethos Panel */}
        <div className="mt-16 bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-slate-950 rounded-lg text-amber-500 border border-slate-805 shrink-0 hidden sm:block">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-sm text-slate-100">Absolute Confidentiality & Fiduciary Care</h3>
              <p className="font-sans text-slate-400 text-xs mt-1 leading-normal max-w-2xl">
                All client files, structure models, and communication streams are secured under attorney-client style accounting privilege and governed by sovereign data privacy regulations.
              </p>
            </div>
          </div>
          <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest border border-slate-805 px-3 py-1.5 rounded bg-slate-950 shrink-0">
            Certified FRC Code 11-A
          </div>
        </div>

      </div>
    </section>
  );
}
