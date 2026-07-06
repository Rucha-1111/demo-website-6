/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Search, Calendar, Clock, BookOpen, X, ArrowUpRight, Share2, CornerDownRight } from "lucide-react";
import { INSIGHT_ARTICLES } from "../data";
import { InsightArticle } from "../types";

export default function Insights() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);

  // Filter articles based on category and search term
  const filteredArticles = INSIGHT_ARTICLES.filter((art) => {
    const matchesCategory = selectedCategory === "all" || art.category === selectedCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const categories = [
    { code: "all", label: "All Insights" },
    { code: "tax", label: "Tax Structuring" },
    { code: "regulatory", label: "Regulatory Compliance" },
    { code: "strategy", label: "Corporate Strategy" },
  ];

  return (
    <section id="insights" className="relative bg-slate-900 py-20 lg:py-28 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs text-amber-500 uppercase tracking-widest">
              Executive Briefings
            </span>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mt-2">
              Tax & Compliance Intelligence
            </h2>
            <div className="h-1 w-12 bg-amber-500 mt-4 rounded"></div>
          </div>

          {/* Quick Search */}
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search briefing indices, tags..."
              className="w-full bg-slate-950 border border-slate-800 rounded pl-10 pr-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
            />
          </div>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-800 pb-5">
          {categories.map((cat) => (
            <button
              key={cat.code}
              onClick={() => setSelectedCategory(cat.code)}
              className={`px-4 py-2 rounded text-xs font-sans tracking-wide transition-all cursor-pointer ${
                selectedCategory === cat.code
                  ? "bg-amber-500/10 text-amber-400 border border-amber-500/40 font-semibold"
                  : "bg-slate-950 border border-slate-850 text-slate-400 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Articles List / Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="bg-slate-950 p-6 rounded-xl border border-slate-800 hover:border-slate-700 hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer group"
                id={`article-card-${article.id}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500 px-2 py-0.5 rounded bg-amber-500/5 border border-amber-500/15">
                      {article.category}
                    </span>
                    <div className="flex items-center space-x-2 text-slate-500 font-mono text-[10px]">
                      <Clock className="w-3 h-3 text-slate-600" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  <h3 className="font-sans font-bold text-sm text-slate-100 group-hover:text-amber-400 transition-colors leading-snug line-clamp-2">
                    {article.title}
                  </h3>
                  
                  <p className="font-sans text-slate-400 text-xs mt-3.5 leading-relaxed line-clamp-3">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-900 flex items-center justify-between">
                  <div>
                    <span className="block font-sans text-slate-200 text-[11px] font-semibold leading-none">
                      {article.author}
                    </span>
                    <span className="block font-sans text-slate-500 text-[9px] mt-0.5 leading-none">
                      {article.authorRole}
                    </span>
                  </div>
                  
                  <button className="p-1.5 rounded bg-slate-900 border border-slate-850 text-slate-400 group-hover:text-white group-hover:border-slate-700 transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center bg-slate-950/40 rounded-xl border border-slate-850">
            <BookOpen className="w-8 h-8 text-slate-600 mx-auto mb-3" />
            <span className="font-mono text-xs text-slate-400">No Advisory Briefs Match Your Query</span>
            <p className="font-sans text-slate-500 text-[11px] mt-1">Try expanding search inputs or select "All Insights"</p>
          </div>
        )}

        {/* Global Regulation Notice */}
        <div className="mt-12 p-4 bg-slate-950 rounded-lg border border-slate-800 flex items-start space-x-3 text-slate-500 text-[11px] font-sans">
          <span className="text-amber-500 font-bold shrink-0">Disclaimer:</span>
          <p className="leading-normal">
            Briefings compiled by Vanguard Chartered Accountants represent high-level conceptual planning references. Under statutory FRC and Fiduciary governance guidelines, corporate managers must seek comprehensive personal engagement opinions before restructuring tax accounts.
          </p>
        </div>

      </div>

      {/* ARTICLE MODAL READ-MORE DRAWER */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="bg-slate-900 rounded-xl border border-slate-800 max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl animate-scaleUp max-h-[90vh] overflow-y-auto"
            id="article-read-modal"
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-950 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="mb-6 pb-6 border-b border-slate-800">
              <div className="flex items-center space-x-4 mb-3">
                <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500 px-2 py-0.5 rounded bg-amber-500/5 border border-amber-500/15">
                  {activeArticle.category}
                </span>
                <span className="flex items-center gap-1 font-mono text-[10px] text-slate-500">
                  <Calendar className="w-3 h-3" />
                  <span>{activeArticle.date}</span>
                </span>
                <span className="flex items-center gap-1 font-mono text-[10px] text-slate-500">
                  <Clock className="w-3 h-3" />
                  <span>{activeArticle.readTime}</span>
                </span>
              </div>

              <h1 className="font-sans font-bold text-lg sm:text-2xl text-white leading-tight">
                {activeArticle.title}
              </h1>

              {/* Author Badge */}
              <div className="flex items-center space-x-3 mt-4 bg-slate-950 p-3 rounded border border-slate-800">
                <div className="w-7 h-7 rounded-full bg-slate-900 flex items-center justify-center border border-amber-500/40 text-amber-500 text-[10px] font-bold">
                  {activeArticle.author.split(" ").pop()?.substring(0, 2)}
                </div>
                <div>
                  <span className="block font-sans text-xs font-semibold text-white">
                    {activeArticle.author}
                  </span>
                  <span className="block font-sans text-[10px] text-slate-500 leading-none">
                    {activeArticle.authorRole}
                  </span>
                </div>
                <div className="ml-auto text-[9px] font-mono text-slate-500 uppercase tracking-widest bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
                  Author Verified
                </div>
              </div>
            </div>

            {/* Modal Body with formatted Markdown style text paragraphs */}
            <div className="font-sans text-slate-300 text-xs sm:text-sm leading-relaxed space-y-4">
              {activeArticle.content.split("\n\n").map((para, index) => {
                // Formatting markdown subtitles
                if (para.startsWith("### ")) {
                  return (
                    <h3 key={index} className="font-sans font-bold text-sm sm:text-base text-white pt-3 mb-1 flex items-center gap-2">
                      <CornerDownRight className="w-3.5 h-3.5 text-amber-500" />
                      {para.replace("### ", "")}
                    </h3>
                  );
                }
                // Formatting bullet list items
                if (para.includes("1. ") || para.includes("- ")) {
                  return (
                    <ul key={index} className="list-disc list-inside space-y-1.5 pl-2 text-slate-400">
                      {para.split("\n").map((li, lIdx) => (
                        <li key={lIdx} className="text-xs sm:text-sm">
                          {li.replace(/^\d+\.\s*/, "").replace(/^-\s*/, "")}
                        </li>
                      ))}
                    </ul>
                  );
                }
                return <p key={index}>{para}</p>;
              })}
            </div>

            {/* Tags footer */}
            <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[9px] text-slate-500 uppercase tracking-wider mr-2">Indexing Tags:</span>
              {activeArticle.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[10px] text-slate-400 font-mono"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Action buttons inside modal */}
            <div className="mt-8 flex justify-end space-x-3 border-t border-slate-850 pt-4">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Shareable briefing index link copied to clipboard.");
                }}
                className="px-3.5 py-1.5 rounded bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-white border border-slate-850 text-xs font-mono tracking-wide transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Share2 className="w-3 h-3" />
                <span>Share Index</span>
              </button>
              <button
                onClick={() => setActiveArticle(null)}
                className="px-4 py-2 rounded bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-sans font-semibold tracking-wider uppercase transition-all cursor-pointer"
              >
                Close Briefing
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
