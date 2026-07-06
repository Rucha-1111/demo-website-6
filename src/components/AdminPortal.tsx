/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Database, Search, Trash2, CheckCircle, RefreshCw, X, Eye, FileSpreadsheet, PlusCircle, Building, AlertTriangle } from "lucide-react";
import { BookingRequest } from "../types";

interface AdminPortalProps {
  onClose: () => void;
  onRefreshBadge: () => void;
}

export default function AdminPortal({ onClose, onRefreshBadge }: AdminPortalProps) {
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<BookingRequest | null>(null);

  // Load from local storage
  const loadBookings = () => {
    const dataStr = localStorage.getItem("vanguard_bookings");
    if (dataStr) {
      setBookings(JSON.parse(dataStr));
    } else {
      setBookings([]);
    }
    onRefreshBadge();
  };

  useEffect(() => {
    loadBookings();
  }, []);

  // Seed sample high-end corporate leads for visual review
  const seedDemoLeads = () => {
    const demoLeads: BookingRequest[] = [
      {
        id: "VCA-384912-ENG",
        clientName: "David Vance",
        companyName: "Aether Grid Systems Inc.",
        email: "d.vance@aethergrid.com",
        phone: "+1 (415) 555-0922",
        serviceInterest: "Strategic Corporate Taxation",
        preferredDate: "2026-07-15",
        preferredTime: "11:30",
        message: "Requesting guidance on R&D credit capture under our revised AI infrastructure software investments. Annual gross margins: $45M. Estimate shows potential $9M structural relief.",
        status: "pending",
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
      },
      {
        id: "VCA-829104-ENG",
        clientName: "Elena Rostova",
        companyName: "Rostova Sovereign Energy",
        email: "e.rostova@rostova-energy.ch",
        phone: "+41 (0) 44 912 3000",
        serviceInterest: "M&A Advisory & Valuation",
        preferredDate: "2026-07-22",
        preferredTime: "14:00",
        message: "Beginning buy-side due diligence for a logistics firm integration in Germany. Enterprise target value approx $120M. We require forensic auditing on their deferred tax balances.",
        status: "confirmed",
        createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
      },
      {
        id: "VCA-551029-ENG",
        clientName: "George Tanaka",
        companyName: "Tanaka Family Asset Trust",
        email: "g.tanaka@tanakatrust.sg",
        phone: "+65 6712 9005",
        serviceInterest: "Corporate Regulatory Assurance",
        preferredDate: "2026-08-03",
        preferredTime: "10:00",
        message: "Analyzing cross-border holding trusts alignment following CRS reporting modifications in Singapore. Requires senior trustee advisory.",
        status: "completed",
        createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
      },
    ];

    localStorage.setItem("vanguard_bookings", JSON.stringify(demoLeads));
    loadBookings();
  };

  // Modify individual lead status
  const updateStatus = (id: string, nextStatus: "pending" | "confirmed" | "completed") => {
    const updated = bookings.map((b) => {
      if (b.id === id) {
        return { ...b, status: nextStatus };
      }
      return b;
    });
    localStorage.setItem("vanguard_bookings", JSON.stringify(updated));
    setBookings(updated);
    if (selectedBooking && selectedBooking.id === id) {
      setSelectedBooking({ ...selectedBooking, status: nextStatus });
    }
  };

  // Delete lead log
  const deleteBooking = (id: string) => {
    const filtered = bookings.filter((b) => b.id !== id);
    localStorage.setItem("vanguard_bookings", JSON.stringify(filtered));
    setBookings(filtered);
    setSelectedBooking(null);
    onRefreshBadge();
  };

  // Wipe all bookings
  const wipeAll = () => {
    if (confirm("Are you sure you want to clear all consultation records from the sandboxed local registry?")) {
      localStorage.removeItem("vanguard_bookings");
      setBookings([]);
      setSelectedBooking(null);
      onRefreshBadge();
    }
  };

  // Search filter
  const searchedBookings = bookings.filter((b) => {
    return (
      b.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (b.companyName && b.companyName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      b.serviceInterest.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl relative">
        
        {/* Top Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <span className="font-mono text-[9px] tracking-wider uppercase text-amber-500">Back-office Ledger</span>
              <h2 className="font-sans font-bold text-sm sm:text-base text-white">Client Relationship CRM Portal</h2>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={seedDemoLeads}
              className="px-3 py-1.5 rounded bg-amber-500/10 hover:bg-amber-500/25 border border-amber-500/30 text-amber-400 font-mono text-[10px] uppercase tracking-wide transition-all cursor-pointer flex items-center gap-1.5"
              title="Pre-populate mock leads to review full table layouts"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Seed Corporate Leads</span>
            </button>

            {bookings.length > 0 && (
              <button
                onClick={wipeAll}
                className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/25 border border-red-500/30 text-red-400 transition-colors cursor-pointer"
                title="Wipe Local Registry"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dashboard Core Grid */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Table / List Column */}
          <div className="lg:col-span-8 p-6 border-r border-slate-800/60 overflow-y-auto flex flex-col">
            
            {/* Search Input */}
            <div className="relative mb-5 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search registered ref keys, directors, or enterprises..."
                className="w-full bg-slate-950 border border-slate-800 rounded pl-10 pr-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            {/* Leads Table Container */}
            <div className="flex-1 overflow-x-auto min-h-[300px]">
              {searchedBookings.length > 0 ? (
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 font-mono text-[9px] uppercase tracking-wider">
                      <th className="pb-3 pl-1">Ref ID / Date</th>
                      <th className="pb-3">Client Enterprise</th>
                      <th className="pb-3">Interest Scope</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right">View</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/40 text-slate-300">
                    {searchedBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-slate-950/40 transition-colors">
                        <td className="py-3 pl-1">
                          <span className="block font-mono font-bold text-amber-500 tracking-wide text-[11px]">{b.id}</span>
                          <span className="block text-[10px] text-slate-500 mt-0.5">
                            {b.createdAt ? new Date(b.createdAt).toLocaleDateString() : b.preferredDate}
                          </span>
                        </td>
                        <td className="py-3">
                          <span className="block font-sans font-bold text-slate-200 text-xs">{b.clientName}</span>
                          <span className="block text-[10px] text-slate-500 mt-0.5">{b.companyName}</span>
                        </td>
                        <td className="py-3 text-slate-400 font-medium">
                          {b.serviceInterest}
                        </td>
                        <td className="py-3">
                          <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wide ${
                            b.status === "completed"
                              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25"
                              : b.status === "confirmed"
                              ? "bg-amber-500/10 text-amber-400 border border-amber-500/25"
                              : "bg-slate-950 text-slate-400 border border-slate-800"
                          }`}>
                            {b.status}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <button
                            onClick={() => setSelectedBooking(b)}
                            className="p-1 rounded bg-slate-950 border border-slate-850 hover:border-amber-500/40 hover:text-white transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="h-full flex flex-col items-center justify-center py-16 text-center">
                  <Database className="w-8 h-8 text-slate-700 mb-3" />
                  <span className="font-mono text-xs text-slate-400">Registry Log Empty</span>
                  <p className="font-sans text-slate-500 text-[11px] mt-1 max-w-sm leading-normal">
                    Submit corporate parameters via the consultation form or click "Seed Corporate Leads" to instantly load interactive sandbox records.
                  </p>
                </div>
              )}
            </div>

            {/* Quick overview metrics block */}
            <div className="mt-6 pt-4 border-t border-slate-800 grid grid-cols-3 gap-4 text-center">
              <div className="bg-slate-950 p-3 rounded border border-slate-850">
                <span className="font-mono text-[9px] text-slate-500 uppercase block leading-none mb-1">Total Leads</span>
                <span className="font-sans font-black text-white text-sm">{bookings.length} Registered</span>
              </div>
              <div className="bg-slate-950 p-3 rounded border border-slate-850">
                <span className="font-mono text-[9px] text-slate-500 uppercase block leading-none mb-1">Active Scopes</span>
                <span className="font-sans font-black text-amber-500 text-sm">
                  {bookings.filter(b => b.status === "confirmed" || b.status === "pending").length} Pending
                </span>
              </div>
              <div className="bg-slate-950 p-3 rounded border border-slate-850">
                <span className="font-mono text-[9px] text-slate-500 uppercase block leading-none mb-1">Complete</span>
                <span className="font-sans font-black text-emerald-400 text-sm">
                  {bookings.filter(b => b.status === "completed").length} Audited
                </span>
              </div>
            </div>

          </div>

          {/* Right Lead Detail View Panel */}
          <div className="lg:col-span-4 bg-slate-950/40 p-6 overflow-y-auto border-t lg:border-t-0 border-slate-800 flex flex-col justify-between">
            {selectedBooking ? (
              <div className="space-y-6 animate-fadeIn">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[10px] text-slate-500 uppercase">Lead Inspection</span>
                    <button
                      onClick={() => setSelectedBooking(null)}
                      className="text-xs font-mono text-slate-500 hover:text-white"
                    >
                      Deselect
                    </button>
                  </div>

                  <div className="flex items-start space-x-3 bg-slate-900 p-4 rounded-lg border border-slate-850">
                    <div className="w-8 h-8 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0">
                      <Building className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-slate-200 text-sm leading-tight">
                        {selectedBooking.clientName}
                      </h3>
                      <p className="font-sans text-[11px] text-slate-400 mt-0.5">{selectedBooking.companyName}</p>
                    </div>
                  </div>
                </div>

                {/* Technical data table */}
                <div className="space-y-3.5 text-xs font-sans">
                  <div>
                    <span className="block font-mono text-[9px] text-slate-500 uppercase leading-none mb-1">Reference ID</span>
                    <span className="font-mono font-bold text-amber-400">{selectedBooking.id}</span>
                  </div>

                  <div>
                    <span className="block font-mono text-[9px] text-slate-500 uppercase leading-none mb-1">Direct Contact</span>
                    <p className="font-medium text-slate-300">
                      Email: <a href={`mailto:${selectedBooking.email}`} className="text-amber-500 underline">{selectedBooking.email}</a> <br />
                      Phone: <span className="text-slate-400">{selectedBooking.phone}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-slate-900 pt-3">
                    <div>
                      <span className="block font-mono text-[9px] text-slate-500 uppercase leading-none mb-1">Service Requested</span>
                      <span className="font-semibold text-slate-300 leading-normal block">{selectedBooking.serviceInterest}</span>
                    </div>
                    <div>
                      <span className="block font-mono text-[9px] text-slate-500 uppercase leading-none mb-1">Meeting Reserved</span>
                      <span className="font-semibold text-amber-400 leading-normal block">
                        {selectedBooking.preferredDate} <br /> @ {selectedBooking.preferredTime}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-slate-900 pt-3">
                    <span className="block font-mono text-[9px] text-slate-500 uppercase leading-none mb-1">Transcript Briefing Notes</span>
                    <p className="font-sans text-slate-400 text-xs leading-normal italic bg-slate-950 p-3.5 rounded border border-slate-900 max-h-[160px] overflow-y-auto whitespace-pre-wrap">
                      "{selectedBooking.message || "No technical briefing notes submitted."}"
                    </p>
                  </div>
                </div>

                {/* Lead Status Adjuster Actions */}
                <div className="pt-4 border-t border-slate-900 space-y-2.5">
                  <span className="block font-mono text-[9px] text-slate-500 uppercase">Change Engagement Status</span>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => updateStatus(selectedBooking.id, "pending")}
                      className={`py-1.5 rounded font-mono text-[9px] uppercase border transition-all cursor-pointer ${
                        selectedBooking.status === "pending"
                          ? "bg-slate-800 border-slate-600 text-white font-bold"
                          : "bg-slate-950 border-slate-900 text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      Pending
                    </button>
                    <button
                      onClick={() => updateStatus(selectedBooking.id, "confirmed")}
                      className={`py-1.5 rounded font-mono text-[9px] uppercase border transition-all cursor-pointer ${
                        selectedBooking.status === "confirmed"
                          ? "bg-amber-500/10 border-amber-500/40 text-amber-400 font-bold"
                          : "bg-slate-950 border-slate-900 text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      Confirm
                    </button>
                    <button
                      onClick={() => updateStatus(selectedBooking.id, "completed")}
                      className={`py-1.5 rounded font-mono text-[9px] uppercase border transition-all cursor-pointer ${
                        selectedBooking.status === "completed"
                          ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400 font-bold"
                          : "bg-slate-950 border-slate-900 text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      Complete
                    </button>
                  </div>

                  <button
                    onClick={() => deleteBooking(selectedBooking.id)}
                    className="w-full mt-2 py-2 border border-red-500/20 hover:border-red-500/50 bg-red-500/5 hover:bg-red-500/10 text-red-400 text-xs rounded font-sans font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete Record From Ledger</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-600 font-sans">
                <FileSpreadsheet className="w-8 h-8 text-slate-850 mb-2.5" />
                <span className="font-mono text-xs text-slate-400">Select Lead to Inspect</span>
                <p className="text-[11px] text-slate-500 mt-1 max-w-[200px] leading-normal">
                  Click the magnifying/eye action of any corporate line on the left to verify active parameters.
                </p>
              </div>
            )}

            <div className="text-center pt-6 border-t border-slate-900 flex items-center justify-center gap-1 text-[9px] font-mono text-slate-600 uppercase">
              <Database className="w-3 h-3 text-slate-700" />
              <span>Sandbox Storage - 100% Client Sovereign</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
