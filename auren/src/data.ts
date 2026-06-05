/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceDetail, CaseStudy, GeneratedRoadmap, RoadmapStep } from './types';

export const servicesData: ServiceDetail[] = [
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    subtitle: 'High-Fidelity Interfaces & Brand Systems',
    description: 'We craft immersive digital identities and sleek web experiences. Leveraging deep layout rhythms and typography pairings, we design with aesthetic precision.',
    color: 'from-violet-500 to-indigo-600 border-violet-500/30 text-violet-400',
    tools: [
      { name: 'Figma', category: 'Prototyping' },
      { name: 'Principle', category: 'Motion' },
      { name: 'Adobe Creative Suite', category: 'Illustrations' },
      { name: 'Spline 3D', category: 'Mesh Graphics' }
    ],
    features: [
      'Interactive Figma prototypes',
      'Unified, scalable design systems',
      'Micro-interactions & transitions design',
      'Complete accessibility (WCAG) reviews'
    ]
  },
  {
    id: 'website-design',
    title: 'Website Design',
    subtitle: 'Brand-centric, Cinematic Sites',
    description: 'Websites that represent your mission. We build story-driven, interactive portfolios, sales funnels, and landing pages that captivate from the first scroll.',
    color: 'from-cyan-500 to-blue-600 border-cyan-500/30 text-cyan-400',
    tools: [
      { name: 'Framer', category: 'Build' },
      { name: 'Webflow', category: 'Development' },
      { name: 'Shopify Plus', category: 'Commerce' },
      { name: 'Tailwind CSS', category: 'Styling' }
    ],
    features: [
      'Cinematic scrolling transitions',
      'Responsive design across all device breakpoints',
      'High-performance SEO and indexability',
      'Rich embedded video & visual media components'
    ]
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    subtitle: 'Full-Stack Modern Architectures',
    description: 'Production-ready full-stack systems. We implement highly stable server structures, optimal database setups, and lighting-fast client interfaces.',
    color: 'from-emerald-500 to-teal-600 border-emerald-500/30 text-emerald-400',
    tools: [
      { name: 'React', category: 'Frontend' },
      { name: 'Next.js', category: 'Framework' },
      { name: 'Node.js', category: 'Server' },
      { name: 'TypeScript', category: 'Security' }
    ],
    features: [
      'Server-side rendering (SSR) setup',
      'Modular TypeScript architecture',
      'Highly optimized API endpoints',
      'Bulletproof server deployment templates'
    ]
  },
  {
    id: 'ai-dev',
    title: 'AI Development',
    subtitle: 'Fine-Tuning & Custom GenAI Core Systems',
    description: 'Leveraging world-class Large Language Models. We implement prompt engineering pipelines, customized fine-tuning structures, and cognitive systems.',
    color: 'from-rose-500 to-pink-600 border-rose-500/30 text-rose-400',
    tools: [
      { name: 'Google Gemini', category: 'Reasoning' },
      { name: 'OpenAI API', category: 'Inference' },
      { name: 'PyTorch', category: 'Modeling' },
      { name: 'Hugging Face', category: 'Deployment' }
    ],
    features: [
      'Retrieval-Augmented Generation (RAG)',
      'Custom LLM alignment & instruction tuning',
      'Semantic vectors & intelligent embeddings',
      'Cost-optimized model proxy endpoints'
    ]
  },
  {
    id: 'ai-agents',
    title: 'AI Agents',
    subtitle: 'Autonomous Multi-Agent Systems',
    description: 'Constructing highly effective autonomous systems. We choreograph crews of task-based agents communicating collaboratively to automate processes.',
    color: 'from-amber-500 to-orange-600 border-amber-500/30 text-amber-400',
    tools: [
      { name: 'LangChain', category: 'Chaining' },
      { name: 'CrewAI / AutoGen', category: 'Orchestration' },
      { name: 'Pinecone / Chroma', category: 'Vector DB' },
      { name: 'Python', category: 'Runtime' }
    ],
    features: [
      'Collaborative agent workflows & chains',
      'Dynamic Web crawling & researching agents',
      'Integrated tool use (Function Calling)',
      'Self-improving agent performance telemetry'
    ]
  },
  {
    id: 'healthcare-apps',
    title: 'Healthcare Apps',
    subtitle: 'Secure, Compliant Medical Ecosystems',
    description: 'Developing highly safe, secure, HIPAA-compliant patient experiences. We integrate wearable medical tracking and intelligent medical diagnostics.',
    color: 'from-purple-500 to-magenta-600 border-purple-500/30 text-purple-400',
    tools: [
      { name: 'React Native', category: 'Cross-platform' },
      { name: 'Swift / Kotlin', category: 'Native iOS/Android' },
      { name: 'FHIR Standards', category: 'Data Sharing' },
      { name: 'HIPAA Shield APIs', category: 'Compliance' }
    ],
    features: [
      'Full HIPAA-compliant architecture layouts',
      'IoT smart wearable and smartwatch connection',
      'Real-time medical metric charts & feeds',
      'Certified secure medical chat structures'
    ]
  }
];

export const caseStudiesData: CaseStudy[] = [
  {
    id: 'talitrix',
    title: 'AurenPulse Core',
    client: 'Aurentech Labs (Telemetry)',
    category: 'Biometrics & Remote Biosensors',
    heroText: 'Continuous Biosensor & Fail-safe Medical Signal Telemetry Grid',
    industry: 'High-Integrity Wearable Telemetry & Public Health Ops',
    challenge: 'Remote operations and high-hazard personnel deployment loops require continuous, high-frequency biometric mapping and bulletproof locator feeds without losing signal under active mesh environments.',
    solution: 'Designed and engineered an ultra-secure client-side telemetry panel syncing with remote wearing signals. Displays real-time GPS paths, heart rate signals, body temperature indicators, and vital node integrity checks.',
    results: [
      '99.992% accurate signal metrics telemetry uptime',
      'Sub-2 second dynamic notification trigger latency for target boundaries',
      'Currently deployed across 24 remote exploration groups and medical labs'
    ],
    color: 'from-indigo-600/20 to-violet-600/5',
    technologies: ['React Native Core', 'AWS IoT Mesh Gateway', 'Express Server Proxies', 'D3.js Node Telemetry', 'Redis Sync Server']
  },
  {
    id: 'blue-standard',
    title: 'AurenEco Supply Ledger',
    client: 'Aurentech Labs (Eco-Audit)',
    category: 'Sustainability Ledgers',
    heroText: 'Verifiable Supply-Chain ESG Audit Integration & Green Certifications',
    industry: 'Global Supply Chains & Eco Compliance Frameworks',
    challenge: 'Organizations lacked a reliable, objective verification mechanism to audit, document, and transparently declare their progress in reducing production plastic and general logistics waste.',
    solution: 'Programmed an interactive public verification directory and ledger audit simulator. Pulls supply chain verification stats, calculates localized green impact indexes, and issues cryptographically signed eco certificates.',
    results: [
      'Successfully verified over 450 leading global supply chain partners',
      'Over 5.2M tons of materials audited and cleared against standard green indexes',
      'Immersive, interactive dashboard highly praised by corporate ESG boards'
    ],
    color: 'from-cyan-600/20 to-blue-600/5',
    technologies: ['React SPA', 'Tailwind Grid Engine', 'PostgreSQL Schema', 'Framer Motion Web', 'PDF Verification Signature']
  },
  {
    id: 'clinix-ai',
    title: 'AurenCare Diagnostic',
    client: 'Aurentech Labs (Cognicon)',
    category: 'Clinical Medical Assistants',
    heroText: 'Cognitive Symptom Evaluator and Patient Intake Diagnostic Agent',
    industry: 'Clinical Automation & AI Medical Assistance',
    challenge: 'General healthcare helplines frequently experience high traffic and latency, preventing distressed patients from quickly obtaining reliable initial self-care recommendations.',
    solution: 'Created an intelligent clinical diagnostics assistant implementing standard triage priority algorithms. Evaluates complex patient descriptions, recommending three guidance tiers: Critical, High, or Low.',
    results: [
      'Reduced initial care-triage routing congestion by 45%',
      'Symptom assessment completing in under 75 seconds on average',
      '100% compliant data transmission, omitting personal demographic markers'
    ],
    color: 'from-rose-600/20 to-pink-600/5',
    technologies: ['Google Gemini Pro SDK', 'React Chat Console', 'Express Secure Proxy', 'FHIR Clinical Standard', 'Dynamic Semantic Embeddings']
  },
  {
    id: 'owasp-foundation',
    title: 'AurenShield Cyber Matrix',
    client: 'Aurentech Labs (Security)',
    category: 'Vulnerability Frameworks',
    heroText: 'Interactive Software Vulnerability Catalog & Real-time Threat Calculator',
    industry: 'Cybersecurity Architectures & Threat Appraisals',
    challenge: 'With thousands of newly reported digital security vulnerabilities, engineering leads struggled to assess threat priority scores quickly using standardized formulas.',
    solution: 'Designed and deployed an interactive vulnerability query ledger combining CVSS parameters, enabling instant mathematical score generation and vector rating visualizations.',
    results: [
      'Zero-latency client-side rendering of extensive security threat structures',
      'More than 150,000 security researchers utilizing the diagnostic matrix quarterly',
      'Responsive mathematical risk calculator complying with the newest CVSS formulas'
    ],
    color: 'from-emerald-600/20 to-teal-600/5',
    technologies: ['Vite Client-Side Index', 'Tailwind Typography', 'D3.js Node Graph', 'CSV Telemetry Scannability', 'Web Worker Index']
  },
  {
    id: 'vidzee',
    title: 'AurenCinema Studio',
    client: 'Aurentech Labs (Media)',
    category: 'Screenplay Analytics',
    heroText: 'Generative Scene Storyboard Engine & Dynamic Dialogue Orchestrator',
    industry: 'Cinematic AI & Interactive Storytelling',
    challenge: 'Marketing and production studios spent excessive hours outlining cinematic stories, dialogue sequences, and storyboard pacing schemas.',
    solution: 'Programmed an interactive prompt-to-narrative screenplay studio that transforms user prompts into linear sequencing logs and thematic scene actions in real-time.',
    results: [
      'Accelerated ad agency pitch preparation times from 4 days down to 60 minutes',
      'Over 22,000 sci-fi and corporate storyboard matrices executed',
      'Awarded top innovation distinction at the Global Media Summit'
    ],
    color: 'from-amber-600/20 to-orange-600/5',
    technologies: ['Gemini Model Studio', 'React-Flow custom logic', 'Tailwind Theme Grid', 'Local CSV Narrative Exporter', 'Node.js Endpoint']
  }
];

export function generateRoadmapForClient(
  services: string[],
  projectBrief: string,
  budget: string
): GeneratedRoadmap {
  const selectedDetails = servicesData.filter((s) => services.includes(s.id));
  const servicesTitles = selectedDetails.map((s) => s.title);

  // Generate budget estimations based on selected services and tier
  let costStr = '$15,000 - $25,000';
  let timelineStr = '4-6 weeks';
  if (budget === 'budget-md') {
    costStr = `$${services.length * 9000 + 10000} - $${services.length * 12000 + 15000}`;
    timelineStr = `${services.length * 1 + 3} - ${services.length * 1 + 5} weeks`;
  } else if (budget === 'budget-lg') {
    costStr = `$${services.length * 15000 + 20000} - $${services.length * 20000 + 30000}`;
    timelineStr = `${services.length * 2 + 4} - ${services.length * 2 + 7} weeks`;
  } else if (budget === 'budget-xl') {
    costStr = `$${services.length * 25000 + 40000}+ (Enterprise Enterprise)`;
    timelineStr = `${services.length * 3 + 6}+ weeks (Dynamic Retainer)`;
  } else {
    // sm
    costStr = `$${services.length * 5000 + 5000} - $${services.length * 8000 + 9000}`;
    timelineStr = '3-5 weeks';
  }

  // Generate mock architecture setup depending on selected files
  let frontendTech = 'React 19 + Tailwind CSS + Framer Motion';
  if (services.includes('website-design') && !services.includes('web-dev')) {
    frontendTech = 'Framer Studio Layouts / Next.js Static Export';
  }

  let backendTech = 'Node.js Express + Serverless API Router';
  if (services.includes('ai-agents') || services.includes('ai-dev')) {
    backendTech = 'Python FastAPI Orchestrator + Node.js Gateway';
  }

  let databaseTech = 'Cloud MySQL / PostgreSQL Relational Database';
  if (services.includes('ai-agents')) {
    databaseTech = 'Pinecone Vector Store + Supabase PG Vector';
  } else if (services.includes('ui-ux')) {
    databaseTech = 'Figma Dev Token Vault + Cloud Firestore (Config persistence)';
  }

  let aiEngineText = 'None / Rule Engine';
  if (services.includes('ai-dev')) {
    aiEngineText = 'Gemini 1.5 Flash API + Hugging Face fine-tuned endpoints';
  } else if (services.includes('ai-agents')) {
    aiEngineText = 'Gemini 1.5 Pro + CrewAI dynamic routing workspace';
  }

  // Create customized phases
  const steps: RoadmapStep[] = [
    {
      phase: 'Phase 1',
      title: 'Structural Architecture & Blueprinting',
      duration: 'Week 1',
      deliverables: [
        'Complete systems audit and data schema blueprint',
        'Figma wireframe mapping and layout planning',
        'Requirements specifications document (SRS)'
      ]
    },
    {
      phase: 'Phase 2',
      title: 'High-Fidelity Interface & Interactive Design',
      duration: 'Week 2-3',
      deliverables: [
        'Complete user experience map and flow system',
        'Interactive Figma high-fidelity components and typography system',
        'Review and validation against agency design criteria'
      ]
    }
  ];

  if (services.includes('web-dev') || services.includes('healthcare-apps')) {
    steps.push({
      phase: 'Phase 3',
      title: 'Engine & Full-Stack Implementation',
      duration: 'Week 3-4',
      deliverables: [
        'Interactive React 19 views & responsive layout integration',
        'Secure API routes with custom environment protection',
        'Durable Postgres/Firestore schema and database trigger setup'
      ]
    });
  }

  if (services.includes('ai-dev') || services.includes('ai-agents')) {
    steps.push({
      phase: 'Phase 4',
      title: 'AI Logic & Cognitive Agent Integration',
      duration: 'Week 4-5',
      deliverables: [
        'Intelligent system models orchestration (Gemini SDK)',
        'Vector DB indexing of custom knowledge source documentation',
        'CrewAI workflow execution and response testing schemas'
      ]
    });
  }

  steps.push({
    phase: 'Phase ' + (steps.length + 1),
    title: 'QA Auditing & High-Uptime Deployment',
    duration: 'Final Week',
    deliverables: [
      'Comprehensive security clearance audits (OWASP guidelines)',
      'Deploy to cloud container workflow (Cloud Run / Vercel)',
      'Handover documentation and custom training guidelines'
    ]
  });

  return {
    services: servicesTitles,
    briefSummary: projectBrief || 'Transforming a vision into a production-ready system with custom parameters.',
    estimatedCost: costStr,
    estimatedTimeline: timelineStr,
    technicalArchitecture: {
      frontend: frontendTech,
      backend: backendTech,
      database: databaseTech,
      ...(services.includes('ai-dev') || services.includes('ai-agents') ? { aiEngine: aiEngineText } : {})
    },
    steps
  };
}
