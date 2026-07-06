/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ShieldCheck, Menu, X, Landmark, FileText, Database, Layers } from "lucide-react";

interface NavbarProps {
  onNavigate: (section: string) => void;
  onToggleAdmin: () => void;
  isAdminOpen: boolean;
  adminBadgeCount: number;
}

export default function Navbar({ onNavigate, onToggleAdmin, isAdminOpen, adminBadgeCount }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Credentials", href: "credentials" },
    { label: "Industries", href: "industries" },
    { label: "Expertise & Services", href: "services" },
    { label: "Savings Estimator", href: "estimator" },
    { label: "Partners", href: "partners" },
    { label: "Insights", href: "insights" },
    { label: "Contact & Consult", href: "contact" },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-900/95 backdrop-blur-md shadow-lg border-b border-slate-800/80 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <div
            onClick={() => handleNavClick("hero")}
            className="flex items-center space-x-3 cursor-pointer group"
            id="nav-logo"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-md shadow-amber-500/20 group-hover:scale-105 transition-all duration-300">
              <Landmark className="w-5.5 h-5.5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-bold tracking-wider text-lg text-white uppercase leading-none">
                Vanguard
              </span>
              <span className="font-mono text-[10px] tracking-widest text-amber-500 uppercase mt-1">
                Chartered Accountants
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="px-3 py-2 rounded-md font-sans text-xs font-medium tracking-wide text-slate-300 hover:text-white hover:bg-slate-800/40 transition-all duration-200 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Call to Actions & Dashboard Access */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={onToggleAdmin}
              className={`relative px-3.5 py-1.5 rounded font-mono text-[11px] tracking-wider uppercase flex items-center space-x-1.5 border transition-all duration-300 cursor-pointer ${
                isAdminOpen
                  ? "bg-amber-500/10 text-amber-400 border-amber-500/40 shadow-sm"
                  : "bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700"
              }`}
              title="Client Relationship CRM Portal"
            >
              <Database className="w-3.5 h-3.5" />
              <span>CRM Portal</span>
              {adminBadgeCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[9px] font-sans font-bold text-slate-950 animate-pulse">
                  {adminBadgeCount}
                </span>
              )}
            </button>

            <button
              onClick={() => handleNavClick("contact")}
              className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-sans text-xs font-semibold tracking-wider uppercase rounded shadow-md shadow-amber-500/10 hover:shadow-amber-500/25 transition-all duration-300 cursor-pointer hover:-translate-y-0.5"
            >
              Book Consult
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center lg:hidden space-x-2">
            <button
              onClick={onToggleAdmin}
              className="relative p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800/40 transition-colors"
            >
              <Database className="w-4.5 h-4.5" />
              {adminBadgeCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-500 text-[8px] font-sans font-bold text-slate-950">
                  {adminBadgeCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800/40 transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-slate-800 py-4 px-4 space-y-2 animate-fadeIn">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className="block w-full text-left px-3 py-2.5 rounded font-sans text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-900 flex flex-col space-y-2">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onToggleAdmin();
              }}
              className="w-full py-2.5 rounded font-mono text-xs uppercase tracking-wider bg-slate-900 border border-slate-800 text-amber-500 flex items-center justify-center space-x-2"
            >
              <Database className="w-4 h-4" />
              <span>Access CRM Portal ({adminBadgeCount})</span>
            </button>
            <button
              onClick={() => handleNavClick("contact")}
              className="w-full py-2.5 rounded font-sans text-xs uppercase tracking-wider font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 text-center flex items-center justify-center"
            >
              Book Corporate Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
