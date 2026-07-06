/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StatItem {
  id: string;
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
  sublabel: string;
  icon: string;
}

export interface AchievementItem {
  id: string;
  year: string;
  title: string;
  description: string;
  organization: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: "tax" | "audit" | "advisory" | "compliance";
  shortDesc: string;
  longDesc: string;
  features: string[];
  metrics: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  qualification: string; // e.g., FCA, B.Com, DISA
  bio: string;
  specialization: string[];
  image: string;
  email: string;
  linkedin: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  category: "tax" | "regulatory" | "finance" | "strategy";
  date: string;
  readTime: string;
  summary: string;
  content: string;
  author: string;
  authorRole: string;
  tags: string[];
}

export interface BookingRequest {
  id: string;
  clientName: string;
  companyName?: string;
  email: string;
  phone: string;
  serviceInterest: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  status: "pending" | "confirmed" | "completed";
  createdAt: string;
}

export interface TaxEstimateResult {
  estimatedSavings: number;
  complianceRating: number;
  riskScore: "Low" | "Moderate" | "Action Required";
  nextAdvisoryStep: string;
}
