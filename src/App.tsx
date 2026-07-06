/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Services from "./components/Services";
import Calculator from "./components/Calculator";
import Leadership from "./components/Leadership";
import Insights from "./components/Insights";
import Contact from "./components/Contact";
import AdminPortal from "./components/AdminPortal";
import Footer from "./components/Footer";

export default function App() {
  // Navigation active anchor handling
  const handleNavigate = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // State to hold calculator calculations that get piped into the consultation scheduler
  const [appliedEstimate, setAppliedEstimate] = useState<{
    industry: string;
    revenue: number;
    taxPaid: number;
    savings: number;
    risk: string;
  } | null>(null);

  // Administrative / CRM dashboard toggle state
  const [isAdminPortalOpen, setIsAdminPortalOpen] = useState(false);
  const [crmBadgeCount, setCrmBadgeCount] = useState(0);

  // Update badge count in navbar corresponding to active locally stored bookings
  const refreshCrmBadge = () => {
    try {
      const dataStr = localStorage.getItem("vanguard_bookings");
      if (dataStr) {
        const bookings = JSON.parse(dataStr);
        setCrmBadgeCount(bookings.length);
      } else {
        setCrmBadgeCount(0);
      }
    } catch (e) {
      console.error("Local storage lookup failed", e);
    }
  };

  useEffect(() => {
    refreshCrmBadge();
  }, []);

  // Handler for when user applies calculator parameters
  const handleApplyEstimates = (data: {
    industry: string;
    revenue: number;
    taxPaid: number;
    savings: number;
    risk: string;
  }) => {
    setAppliedEstimate(data);
    // Automatically navigate them to the scheduler section
    handleNavigate("contact");
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 selection:bg-amber-500 selection:text-slate-950 font-sans antialiased scroll-smooth">
      {/* Dynamic Nav Bar */}
      <Navbar
        onNavigate={handleNavigate}
        onToggleAdmin={() => setIsAdminPortalOpen(!isAdminPortalOpen)}
        isAdminOpen={isAdminPortalOpen}
        adminBadgeCount={crmBadgeCount}
      />

      {/* Main Corporate Sections */}
      <main className="relative">
        
        {/* Section 1: Hero Entry with high typographic authority */}
        <Hero onNavigate={handleNavigate} />

        {/* Section 2: Firm statistics, timeline achievements, industries served vertical list */}
        <Stats />

        {/* Section 3: Detailed advisory services master-detail portfolio list */}
        <Services onNavigateToEstimator={() => handleNavigate("estimator")} />

        {/* Section 4: Interactive Corporate Tax & Advisory Savings Estimator widget */}
        <Calculator onApplyEstimates={handleApplyEstimates} />

        {/* Section 5: Fiduciary partners team bio catalog */}
        <Leadership />

        {/* Section 6: Curated expert tax regulatory insights & modal reading deck */}
        <Insights />

        {/* Section 7: Consultation appointment slot booker */}
        <Contact
          appliedEstimate={appliedEstimate}
          onBookingSubmitted={refreshCrmBadge}
        />

      </main>

      {/* Clean Corporate Certifications & Footer Links */}
      <Footer />

      {/* Secure CRM Portal Dashboard Modal Toggle */}
      {isAdminPortalOpen && (
        <AdminPortal
          onClose={() => setIsAdminPortalOpen(false)}
          onRefreshBadge={refreshCrmBadge}
        />
      )}
    </div>
  );
}
