/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Tool {
  name: string;
  category: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  color: string; // Tailwind border or glow colors
  tools: Tool[];
  features: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: string;
  heroText: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  color: string;
  technologies: string[];
}

export interface clientInquiry {
  id: string;
  name: string;
  email: string;
  company?: string;
  budget: 'budget-sm' | 'budget-md' | 'budget-lg' | 'budget-xl';
  servicesSelected: string[];
  brief: string;
  submittedAt: string;
  status: 'In Review' | 'Schedule Call' | 'Proposal Sent';
}

export interface RoadmapStep {
  phase: string;
  title: string;
  duration: string;
  deliverables: string[];
}

export interface GeneratedRoadmap {
  services: string[];
  briefSummary: string;
  estimatedCost: string;
  estimatedTimeline: string;
  technicalArchitecture: {
    frontend: string;
    backend: string;
    aiEngine?: string;
    database: string;
  };
  steps: RoadmapStep[];
}
