/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Landmark, Clock, Calendar, CheckSquare, ShieldCheck, Download, ExternalLink, CalendarDays, KeyRound } from "lucide-react";
import { OFFICE_LOCATIONS, SERVICES } from "../data";
import { BookingRequest } from "../types";

interface ContactProps {
  appliedEstimate: {
    industry: string;
    revenue: number;
    taxPaid: number;
    savings: number;
    risk: string;
  } | null;
  onBookingSubmitted: () => void;
}

export default function Contact({ appliedEstimate, onBookingSubmitted }: ContactProps) {
  // Booking Form State
  const [clientName, setClientName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceInterest, setServiceInterest] = useState("srv-tax");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("10:00");
  const [message, setMessage] = useState("");

  // Confirmation state
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedBooking, setSubmittedBooking] = useState<BookingRequest | null>(null);

  // Synchronize applied estimates from the Tax Calculator tool
  useEffect(() => {
    if (appliedEstimate) {
      // Auto-set the interest based on the estimate logic
      setServiceInterest("srv-tax");
      
      const formatCurrency = (val: number) => {
        return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(val);
      };

      const appendMsg = `Hello. We have modeled our corporate parameters using your interactive advisory ledger:\n- Sector: ${appliedEstimate.industry}\n- Enterprise Revenue: ${formatCurrency(appliedEstimate.revenue)}\n- Estimated Current Tax: ${formatCurrency(appliedEstimate.taxPaid)}\n- Forecasted Advisory Savings: ${formatCurrency(appliedEstimate.savings)}\n- Risk Status: ${appliedEstimate.risk}\n\nWe would like to book a verified advisory session to confirm these offsets.`;
      
      setMessage(appendMsg);
      
      // Auto-scroll to the contact block to give immediate visual feedback
      const element = document.getElementById("contact");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [appliedEstimate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate secure registration code
    const randNum = Math.floor(100000 + Math.random() * 900000);
    const bookingCode = `VCA-${randNum}-ENG`;

    const newBooking: BookingRequest = {
      id: bookingCode,
      clientName,
      companyName: companyName || "Private Capital Client",
      email,
      phone,
      serviceInterest: SERVICES.find(s => s.id === serviceInterest)?.title || "Advisory Services",
      preferredDate: preferredDate || new Date().toISOString().split('T')[0],
      preferredTime,
      message,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    // Retrieve existing logs
    const existingStr = localStorage.getItem("vanguard_bookings");
    const existing: BookingRequest[] = existingStr ? JSON.parse(existingStr) : [];
    existing.push(newBooking);
    localStorage.setItem("vanguard_bookings", JSON.stringify(existing));

    setSubmittedBooking(newBooking);
    setIsSubmitted(true);
    onBookingSubmitted(); // Notify parent so badge count in navbar updates
  };

  const handleResetForm = () => {
    setClientName("");
    setCompanyName("");
    setEmail("");
    setPhone("");
    setServiceInterest("srv-tax");
    setPreferredDate("");
    setPreferredTime("10:00");
    setMessage("");
    setIsSubmitted(false);
    setSubmittedBooking(null);
  };

  return (
    <section id="contact" className="relative bg-slate-950 py-20 lg:py-28 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(217,119,6,0.015)_0%,transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="font-mono text-xs text-amber-500 uppercase tracking-widest">
            Corporate Consultation Interface
          </span>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mt-3">
            Initiate Sovereign Engagement
          </h2>
          <div className="h-1 w-12 bg-amber-500 mx-auto mt-4 rounded"></div>
          <p className="font-sans text-slate-400 text-sm mt-4">
            Connect directly with Vanguard's senior partners. Select a preferred corporate meeting time, and register key advisory topics for statutory review.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column: Corporate Office Addresses */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="font-sans font-bold text-lg text-slate-200 mb-4">Central Dispatch Offices</h3>
              <p className="font-sans text-slate-400 text-xs leading-relaxed mb-6">
                Our global operation desks are fully staffed with licensed FCA chartered accountants. Contact the region corresponding to your structural tax residency for the fastest turn-around.
              </p>

              <div className="space-y-4">
                {OFFICE_LOCATIONS.slice(0, 2).map((off) => (
                  <div key={off.city} className="bg-slate-900/60 p-4 rounded-lg border border-slate-850 flex items-start space-x-3.5">
                    <div className="p-2 bg-slate-950 rounded border border-slate-800 text-amber-500 shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500">{off.city} Hub</span>
                      <h4 className="font-sans font-semibold text-slate-200 text-xs mt-0.5">{off.address}</h4>
                      <div className="flex flex-col sm:flex-row gap-x-4 gap-y-1 mt-2 text-[10px] font-mono text-slate-400">
                        <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-slate-600" /> {off.phone}</span>
                        <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-slate-600" /> {off.email}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Regulatory Accreditations info */}
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-lg">
              <div className="flex items-center space-x-3 text-amber-500 mb-3">
                <ShieldCheck className="w-5 h-5" />
                <h4 className="font-sans font-bold text-xs text-slate-100 uppercase tracking-wider">Statutory Safety Protocol</h4>
              </div>
              <p className="font-sans text-slate-400 text-[11px] leading-relaxed">
                All booking submissions are encoded under secure HTTPS algorithms. To safeguard the transmission of balance-sheet parameters, data is held locally on a sandboxed device sandbox model. No external telemetry occurs.
              </p>
            </div>
          </div>

          {/* Right Column: Dynamic Scheduler Block */}
          <div className="lg:col-span-7">
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="bg-slate-900/90 rounded-xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-5" id="consultation-form">
                
                <div className="flex items-center space-x-3 pb-4 border-b border-slate-800">
                  <CalendarDays className="w-5 h-5 text-amber-500" />
                  <h3 className="font-sans font-bold text-slate-100 text-base">Schedule Partner Meeting</h3>
                </div>

                {appliedEstimate && (
                  <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg flex items-start space-x-3 animate-fadeIn">
                    <CheckSquare className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    <div>
                      <span className="font-sans font-bold text-xs text-amber-400">Calculator Parameters Imposed</span>
                      <p className="font-sans text-[11px] text-slate-400 leading-tight mt-0.5">
                        Your corporate revenue, sector, and estimated annual tax savings have been pre-formatted into the message ledger below.
                      </p>
                    </div>
                  </div>
                )}

                {/* Name & Company Input */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Client Director Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g., Alistair Sterling"
                      className="w-full bg-slate-950 border border-slate-800 rounded px-4 py-2.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Registered Enterprise Name
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g., Sterling Capital Holdings"
                      className="w-full bg-slate-950 border border-slate-800 rounded px-4 py-2.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Email & Phone Input */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Corporate Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="director@firm.com"
                      className="w-full bg-slate-950 border border-slate-800 rounded px-4 py-2.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Direct Telephony Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+44 20 7946 0192"
                      className="w-full bg-slate-950 border border-slate-800 rounded px-4 py-2.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Service Select & Preferred Meeting slot */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-1">
                    <label className="block font-sans text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Service Interest Area
                    </label>
                    <select
                      value={serviceInterest}
                      onChange={(e) => setServiceInterest(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 transition-colors"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title.replace("Strategic ", "")}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-1">
                    <label className="block font-sans text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <label className="block font-sans text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Preferred Time Slot
                    </label>
                    <select
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 transition-colors"
                    >
                      <option value="09:00">09:00 AM (EST/GMT)</option>
                      <option value="10:00">10:00 AM (EST/GMT)</option>
                      <option value="11:30">11:30 AM (EST/GMT)</option>
                      <option value="14:00">02:00 PM (EST/GMT)</option>
                      <option value="15:30">03:30 PM (EST/GMT)</option>
                      <option value="17:00">05:00 PM (EST/GMT)</option>
                    </select>
                  </div>
                </div>

                {/* Briefing notes textarea */}
                <div>
                  <label className="block font-sans text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Scope & Advisory Briefing Notes
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe transaction values, legacy trust assets, or regulatory questions..."
                    className="w-full bg-slate-950 border border-slate-800 rounded px-4 py-2.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-colors font-sans resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-sans text-xs font-bold tracking-wider uppercase rounded shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Landmark className="w-4 h-4" />
                  <span>Register Corporate Appointment</span>
                </button>

              </form>
            ) : (
              // SUBMISSION RECEIPT CARD
              <div className="bg-slate-900 border border-amber-500/40 rounded-xl p-6 sm:p-8 text-slate-200 shadow-2xl relative overflow-hidden animate-fadeIn">
                <div className="absolute -top-1/4 -right-1/4 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

                <div className="text-center pb-6 border-b border-slate-800 flex flex-col items-center">
                  <div className="w-14 h-14 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400 mb-4 border border-emerald-500/20">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <h3 className="font-sans font-bold text-lg text-white">Advisory Request Logged</h3>
                  <p className="font-sans text-slate-400 text-xs mt-1">
                    Your appointment reference code has been securely written to the local registry.
                  </p>
                </div>

                {/* Digital Receipt Metrics */}
                {submittedBooking && (
                  <div className="py-6 space-y-4">
                    <div className="flex justify-between items-center bg-slate-950/80 p-3 rounded border border-slate-850">
                      <span className="font-mono text-[9px] text-slate-500 uppercase">Fiduciary Ref ID</span>
                      <span className="font-mono text-xs font-bold text-amber-500 tracking-wide">{submittedBooking.id}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                      <div>
                        <span className="block font-mono text-[9px] text-slate-500 uppercase leading-none mb-1">Director Name</span>
                        <span className="block font-bold text-slate-200">{submittedBooking.clientName}</span>
                      </div>
                      <div>
                        <span className="block font-mono text-[9px] text-slate-500 uppercase leading-none mb-1">Enterprise Name</span>
                        <span className="block font-bold text-slate-200">{submittedBooking.companyName}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs font-sans border-t border-slate-850/60 pt-4">
                      <div>
                        <span className="block font-mono text-[9px] text-slate-500 uppercase leading-none mb-1">Practice Area</span>
                        <span className="block font-bold text-slate-200">{submittedBooking.serviceInterest}</span>
                      </div>
                      <div>
                        <span className="block font-mono text-[9px] text-slate-500 uppercase leading-none mb-1">Reserved Slot</span>
                        <span className="block font-bold text-amber-400">
                          {submittedBooking.preferredDate} @ {submittedBooking.preferredTime}
                        </span>
                      </div>
                    </div>

                    {submittedBooking.message && (
                      <div className="bg-slate-950/40 p-3 rounded border border-slate-850 text-[11px] text-slate-400 max-h-[140px] overflow-y-auto leading-normal">
                        <span className="block font-mono text-[8px] text-slate-500 uppercase mb-1">Secured Transcript Notes</span>
                        <p className="font-sans italic">"{submittedBooking.message}"</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Interactive Receipt Actions */}
                <div className="pt-6 border-t border-slate-850 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={handleResetForm}
                    className="w-full sm:w-1/2 py-2.5 rounded bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono tracking-wide hover:text-white hover:border-slate-700 transition-all cursor-pointer"
                  >
                    Register New Entry
                  </button>

                  <a
                    href="#hero"
                    onClick={(e) => {
                      e.preventDefault();
                      // Find and scroll to dashboard
                      const el = document.getElementById("credentials");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full sm:w-1/2 py-2.5 rounded bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-xs font-sans font-bold tracking-wider uppercase text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer hover:shadow-lg"
                  >
                    <span>Return to Credentials</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="mt-6 flex items-center justify-center space-x-2 text-[10px] font-mono text-slate-500">
                  <KeyRound className="w-3.5 h-3.5 text-amber-500/80 animate-pulse" />
                  <span>Authorized locally. Verification complete.</span>
                </div>

              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
