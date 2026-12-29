export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'client' | 'api' | 'engine' | 'data' | 'external';
  details: string;
  sourceFiles: string[];
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label: string;
}

export interface ContributorInfo {
  name: string;
  github?: string;
  commits?: number;
  scope: string;
}

export interface ProjectCaseStudy {
  slug: string;
  rank: number;
  flagship?: boolean;
  name: string;
  tagline: string;
  category: string;
  timeline: string;
  collaborative: boolean;
  collaborationBadge: string;
  shortDescription: string;
  githubUrl: string;
  liveDemoUrl: string | null;
  liveDemoNote?: string;
  techStack: string[];
  verifiedHighlights: string[];
  previewCaption: string;
  previewSummaryMetrics: Array<{ label: string; value: string }>;
  architectureNodes: ArchitectureNode[];
  architectureEdges: ArchitectureEdge[];
  caseStudy: {
    problemStatement: string;
    overview: string;
    technicalImplementation: string[];
    backendResponsibilities: string[];
    frontendResponsibilities: string[];
    databaseDesign: string;
    engineeringDecisions: Array<{ title: string; decision: string; impact: string }>;
    verifiedFeatures: string[];
    limitationsAndImprovements: string[];
    individualContributions: string[];
    contributors: ContributorInfo[];
    inspectedFiles: string[];
  };
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'peoplepay360',
    rank: 1,
    flagship: true,
    name: 'PeoplePay360',
    tagline: 'Unified HR Operations, Attendance State Machine & Formula-Driven Payroll Platform',
    category: 'Full-Stack Software Engineering',
    timeline: 'Sept 2026 · Hackathon Finalist Build',
    collaborative: true,
    collaborationBadge: 'Team Project (2 Git Contributors)',
    shortDescription:
      'A MERN-stack HR and payroll management platform modeling employee lifecycles, single-active contract overlap validation, attendance anomaly detection, leave balances, configurable salary rules, batch payruns, PDFKit payslips, and role-scoped Recharts analytics across 17 Mongoose schemas.',
    githubUrl: 'https://github.com/Venkatreddy71/Peoplepay360',
    liveDemoUrl: null,
    liveDemoNote: 'Local MERN application requiring a MongoDB instance and synthetic seed dataset (no public deployment).',
    techStack: [
      'React 18',
      'Vite',
      'Tailwind CSS',
      'React Router v7',
      'Recharts',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT & bcryptjs',
      'PDFKit',
      'Nodemailer',
      'ESLint 9',
      'node:test & Supertest',
    ],
    verifiedHighlights: [
      '17-model MongoDB schema with overlap-guarded employee contracts',
      'Custom Shunting-yard RPN arithmetic parser for salary formulas (zero eval)',
      '5-step payrun pipeline: Preview → Draft → Compute → Validate → Paid/Outbox',
      'Role-based access across Admin, HR Manager, Payroll User & Employee portals',
      'HR-provisioned credential emails via Nodemailer + redacted log fallback',
      'PDFKit payslip generation with normalized ASCII INR + 7/7 node:test security & payroll checks',
    ],
    previewCaption:
      '5-layer MERN architecture linking React RBAC portals, Express guards, payroll/contract engines, and MongoDB.',
    previewSummaryMetrics: [
      { label: 'Mongoose Models', value: '17 Schemas' },
      { label: 'Payrun Stages', value: '5-Step Pipeline' },
      { label: 'Role Scopes', value: '5 RBAC Roles' },
      { label: 'Rule Modes', value: 'Fixed · % · RPN' },
    ],
    architectureNodes: [
      {
        id: 'client',
        label: 'React 18 + Vite SPA',
        sublabel: 'ProtectedRoute · Recharts · 5-Step Wizard',
        layer: 'client',
        details:
          'Role-scoped dashboards (management KPIs vs employee self-service), payrun wizard preview, attendance check-in/out timer, leave requests, and Email Outbox viewer.',
        sourceFiles: ['client/src/App.jsx', 'client/src/pages/CreatePayrunWizard.jsx', 'client/src/pages/Dashboard.jsx'],
      },
      {
        id: 'auth',
        label: 'Express API & RBAC Guards',
        sublabel: 'JWT protect + authorize(...roles)',
        layer: 'api',
        details:
          'Stateless Bearer JWT verification checks active account status and enforces role permissions per route group (ADMIN, HR_MANAGER, PAYROLL_USER, HR_PAYROLL_MANAGER, EMPLOYEE).',
        sourceFiles: ['server/middleware/authMiddleware.js', 'server/middleware/roleMiddleware.js', 'server/controllers/authController.js'],
      },
      {
        id: 'engines',
        label: 'Domain Engines',
        sublabel: 'Contract Lock · RPN Parser · Attendance Audit',
        layer: 'engine',
        details:
          'Sequential salary rule evaluator using a custom Shunting-yard RPN expression parser, date-interval overlap check for RUNNING contracts, and 16-hour missing checkout auto-flagger.',
        sourceFiles: ['server/services/payrollEngine.js', 'server/utils/expressionParser.js', 'server/models/Contract.js'],
      },
      {
        id: 'services',
        label: 'PDF & Outbox Services',
        sublabel: 'PDFKit A4 Stream · Nodemailer · Audit Logs',
        layer: 'external',
        details:
          'Streams A4 payslip PDFs via PDFKit, dispatches HR-provisioned account credentials via Nodemailer SMTP (with console fallback), and persists EmailOutbox and ActivityLog audit records.',
        sourceFiles: ['server/services/pdfService.js', 'server/services/emailService.js', 'server/controllers/payrunController.js'],
      },
      {
        id: 'mongo',
        label: 'MongoDB (17 Collections)',
        sublabel: 'Mongoose ODM + Aggregation Pipelines',
        layer: 'data',
        details:
          'Stores Users, Employees, Contracts, Attendance, TimeOff allocations/requests, SalaryStructures, SalaryRules, Payruns, Payslips, PayrollAlerts, EmailOutbox, and ActivityLogs.',
        sourceFiles: ['server/models/User.js', 'server/models/Payslip.js', 'server/services/seedService.js'],
      },
    ],
    architectureEdges: [
      { from: 'client', to: 'auth', label: 'Axios + JWT Bearer' },
      { from: 'auth', to: 'engines', label: 'Authorized Route Dispatch' },
      { from: 'engines', to: 'mongo', label: 'Read/Write + Aggregations' },
      { from: 'engines', to: 'services', label: 'Payslip PDF & Outbox Trigger' },
    ],
    caseStudy: {
      problemStatement:
        'HR and payroll workflows break down when contracts overlap, unclosed attendance logs silently distort worked days, public signup leaks administrative access, or dynamic salary formulas rely on unsafe dynamic code execution.',
      overview:
        'PeoplePay360 unifies employee directory management, contract enforcement, attendance & leave tracking, configurable salary rules, batch payrun processing, payslip PDF generation, and role-based analytics in one MERN application. Built across iterative hardening cycles, it powers a 50-employee synthetic enterprise dataset across 5 monthly demo payruns.',
      technicalImplementation: [
        'Replaced public role-selecting signup on the login page with HR-provisioned account creation (POST /api/auth/users), while restricting public POST /api/auth/register accounts to UNASSIGNED / PENDING_APPROVAL until approved by HR/Admin.',
        'Implemented Contract.checkOverlap static method evaluating date intersections (StartA <= EndB && EndA >= StartB) across RUNNING contracts before creation or updates.',
        'Built a sequential payroll rule engine supporting FIXED amounts, PERCENTAGE bases (e.g., Basic or Gross), and custom FORMULA expressions evaluated safely via a custom Shunting-yard / RPN arithmetic parser.',
        'Implemented a 5-stage payrun lifecycle: non-persisting preview (/preview), DRAFT creation, batch calculation (COMPUTE), pre-payroll validation (VALIDATE) emitting PayrollAlert rows, PAID lock, and EmailOutbox dispatch recording.',
      ],
      backendResponsibilities: [
        'Express REST API across 11 modular route files with centralized error handling and JWT + role middleware.',
        'MongoDB aggregation pipelines in dashboardController.js computing department salary breakdowns, headcount groupings, and role-scoped KPIs.',
        'Attendance state validation preventing double check-ins, flagging <4h sessions as LOW_HOURS, auto-marking >16h unclosed punches as MISSING_CHECKOUT, and requiring correctionReason with ActivityLog auditing on manual HR edits.',
        'Server-side A4 PDF streaming with PDFKit using explicit ASCII INR formatting to prevent font glyph corruption.',
      ],
      frontendResponsibilities: [
        'React 18 + Vite client with ProtectedRoute guards tailored to Admin, HR, Payroll, and Employee permissions.',
        'Interactive 5-step CreatePayrunWizard validating employee contract readiness before persisting payrun documents.',
        'Recharts Area/Bar/Pie analytics visualizations, CalendarView component, Email Outbox audit log screen, and dev/opt-in quick-role email helpers on the login view (without embedded passwords).',
      ],
      databaseDesign:
        '17 Mongoose schemas linking User ↔ Employee ↔ Department / JobPosition / WorkingSchedule, Employee → Contract → SalaryStructure → SalaryRule[], Attendance, TimeOffType / TimeOffAllocation / TimeOffRequest, and Payrun → Payslip / PayrollAlert / EmailOutbox / ActivityLog.',
      engineeringDecisions: [
        {
          title: 'Shunting-Yard Parser Instead of eval()',
          decision: 'Wrote a tokenizer, infix-to-RPN converter, and stack evaluator in expressionParser.js for salary formulas.',
          impact: 'Eliminates arbitrary JavaScript execution risk when HR/Payroll configures custom formula rules.',
        },
        {
          title: 'Two-Phase Payrun Preview Before Persistence',
          decision: 'Separated /api/payruns/preview from POST /api/payruns so HR inspects contract conflicts without polluting the database.',
          impact: 'Prevents orphan draft payruns and surfaces missing/conflicting contracts upfront (verified across 7/7 node:test + Supertest checks on an isolated MongoDB test DB).',
        },
        {
          title: 'ASCII INR Normalization in PDFKit',
          decision: 'Standardized payslip currency strings to "INR ..." instead of the ₹ Unicode glyph.',
          impact: 'Resolves built-in PDFKit Helvetica font encoding corruption where ₹ rendered as garbled glyphs.',
        },
      ],
      verifiedFeatures: [
        'Fail-closed JWT_SECRET validation, HR-only ADMIN role provisioning guards, and bcrypt hashing with log-redacted SMTP credential dispatch',
        'Strict overlapping RUNNING contract prevention (tested across server/tests/auth.security.test.js and server/tests/payroll.test.js)',
        'Attendance clock-in/out state checks, >16h MISSING_CHECKOUT flagging, and audited HR attendance corrections',
        'Leave request approval workflow automatically deducting remaining TimeOffAllocation balances',
        'Sequential FIXED, PERCENTAGE, and FORMULA salary rule evaluation (including demo EPF 12% and Gratuity 4.81% rules)',
        'Pre-payrun bank account & missing checkout PayrollAlert auditor + PDFKit payslip streaming',
      ],
      limitationsAndImprovements: [
        'Payslip dispatch records EmailOutbox entries with status DISPATCHED without invoking Nodemailer SMTP per payslip (actual SMTP transport is wired only to credential provisioning in authController.js).',
        'Marking a payrun PAID updates database status and ActivityLog entries; no real banking gateway or salary transfer rail is integrated.',
        'All employee, contract, attendance, and 250-payslip records in seedService.js are synthetic demonstration data, and statutory rules are configurable demo templates rather than certified tax compliance.',
        'Overlap validation executes application-level queries without MongoDB multi-document transactions; future hardening should use replica-set transactions for atomic overlap checks and payrun commits.',
      ],
      individualContributions: [
        'Architected the core MERN backend across 17 Mongoose schemas, Express controllers, JWT/RBAC middleware, payroll calculation & RPN formula engines, PDFKit payslip service, Nodemailer credential service, node:test + Supertest security/payroll suites, ESLint 9 client config, and seed pipeline.',
      ],
      contributors: [
        {
          name: 'Venkat Marthala',
          github: 'https://github.com/Venkatreddy71',
          commits: 6,
          scope: 'Core full-stack architecture, backend controllers/models/services, payroll & RPN engines, PDF/email services, seed script, documentation.',
        },
        {
          name: 'Krishna Sahithi',
          github: 'https://github.com/krishnasahithisuraboina7',
          commits: 2,
          scope: 'Calendar UI updates across Attendance, Contracts, CreatePayrunWizard, Employees, TimeOff pages, and README link fix.',
        },
      ],
      inspectedFiles: [
        'server/controllers/payrollController.js',
        'server/controllers/payrunController.js',
        'server/controllers/authController.js',
        'server/controllers/contractController.js',
        'server/controllers/attendanceController.js',
        'server/controllers/timeOffController.js',
        'server/controllers/dashboardController.js',
        'server/services/payrollEngine.js',
        'server/services/emailService.js',
        'server/services/pdfService.js',
        'server/services/seedService.js',
        'server/utils/expressionParser.js',
        'server/tests/auth.security.test.js',
        'server/tests/payroll.test.js',
        'client/eslint.config.js',
        'client/src/App.jsx',
      ],
    },
  },
  {
    slug: 'ecosphere',
    rank: 2,
    name: 'EcoSphere',
    tagline: 'Collaborative ESG Intelligence, PostgreSQL/Prisma Backend & Groq AI Advisor',
    category: 'Full-Stack AI Application',
    timeline: 'July 2026 · 4-Member Team Build',
    collaborative: true,
    collaborationBadge: 'Collaborative Project (4 Team Authors)',
    shortDescription:
      'A collaborative sustainability management platform pairing a React 19 + Vite ESG workspace with an Express, PostgreSQL, and Prisma backend featuring Groq Llama-3.3 contextual recommendations, risk summaries, LLM-assisted emissions projections, Tesseract/PDF document text extraction, and Docker Compose packaging.',
    githubUrl: 'https://github.com/Venkatreddy71/EcoSphere',
    liveDemoUrl: null,
    liveDemoNote: 'Local / Docker Compose stack requiring PostgreSQL and environment configuration (no public deployment).',
    techStack: [
      'React 19',
      'Vite',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Prisma ORM',
      'Groq SDK',
      'Llama 3.3 70B',
      'Socket.io',
      'Tesseract.js',
      'PDF-Parse & PDFKit',
      'Docker & Compose',
      'node:test',
    ],
    verifiedHighlights: [
      '23-model PostgreSQL schema modeled via Prisma ORM across E, S, and G pillars',
      'Contextual Groq (llama-3.3-70b-versatile) ESG chat, recommendations, risk & trend summaries',
      'Heuristic weighted ESG scoring engine (40% Environmental, 30% Social, 30% Governance)',
      'Authenticated Multer + Tesseract.js / pdf-parse document upload & raw text persistence',
      'Fail-closed JWT auth, Helmet security headers, AuditLog middleware & Swagger docs',
      'Verified on isolated PostgreSQL 18, Docker Compose config & 6/6 node:test security checks',
    ],
    previewCaption:
      '4-tier ESG architecture pairing React 19 + Socket.io with Express, Groq Llama-3.3, OCR, and PostgreSQL/Prisma.',
    previewSummaryMetrics: [
      { label: 'Prisma Models', value: '23 Tables' },
      { label: 'LLM Model', value: 'Llama 3.3 70B' },
      { label: 'OCR Engine', value: 'Tesseract + PDF' },
      { label: 'Deployment', value: 'Docker Compose' },
    ],
    architectureNodes: [
      {
        id: 'client',
        label: 'ecosphere-client',
        sublabel: 'React 19 + Socket.io-Client + Data Scope Badges',
        layer: 'client',
        details:
          'Single-page dashboard reading configurable VITE_API_URL / VITE_SOCKET_URL endpoints (/api/auth, /api/dashboard, /api/ai, /api/documents) while labeling client sample workspace tables (mockData.js).',
        sourceFiles: ['ecosphere-client/src/App.jsx', 'ecosphere-client/src/data/mockData.js'],
      },
      {
        id: 'api',
        label: 'Express API + Audit Layer',
        sublabel: 'JWT protect · Helmet · Swagger · AuditLog',
        layer: 'api',
        details:
          'Centralized apiRouter applies auditLogger middleware, mounts modular E/S/G, dashboard, AI, report, and document routes, and serves Swagger API documentation at /api-docs.',
        sourceFiles: ['ecosphere-backend/app.js', 'ecosphere-backend/src/routes/api.router.js', 'ecosphere-backend/src/middleware/audit.middleware.js'],
      },
      {
        id: 'ai-ocr',
        label: 'AI Advisor & OCR Services',
        sublabel: 'Groq Llama-3.3 · Tesseract.js · PDFKit',
        layer: 'engine',
        details:
          'Queries live PostgreSQL emissions/compliance/goal aggregates to prompt Groq Llama-3.3-70B for chat, recommendations, risk analysis, and LLM forecast narratives; extracts raw text from uploaded PDFs/images.',
        sourceFiles: ['ecosphere-backend/src/services/ai.service.js', 'ecosphere-backend/src/services/ocr.service.js', 'ecosphere-backend/src/services/esgCalculator.service.js'],
      },
      {
        id: 'postgres',
        label: 'PostgreSQL 15 + Prisma',
        sublabel: 'Docker Compose DB + API Stack',
        layer: 'data',
        details:
          '23-model relational database tracking Departments, Users, CarbonTransactions, EmissionFactors, Goals, Audits, ComplianceIssues, CSR participations, AI conversations, Documents, and AuditLogs.',
        sourceFiles: ['ecosphere-backend/prisma/schema.prisma', 'ecosphere-backend/docker-compose.yml', 'ecosphere-backend/Dockerfile'],
      },
    ],
    architectureEdges: [
      { from: 'client', to: 'api', label: 'REST Fetch + Socket Handshake' },
      { from: 'api', to: 'ai-ocr', label: 'Context Aggregation + OCR' },
      { from: 'ai-ocr', to: 'postgres', label: 'Prisma Client Queries' },
      { from: 'api', to: 'postgres', label: 'CRUD + Audit Persistence' },
    ],
    caseStudy: {
      problemStatement:
        'Organizations often track carbon emissions, compliance audits, employee CSR participation, and policy acknowledgements in fragmented spreadsheets without unified scoring or contextual decision support.',
      overview:
        'EcoSphere is a collaborative 4-author ESG platform combining relational PostgreSQL persistence with Groq-powered contextual analysis, OCR text ingestion, and containerized backend deployment.',
      technicalImplementation: [
        'Modeled 23 interconnected Prisma models spanning carbon tracking (EmissionFactor, ProductProfile, CarbonTransaction), governance (Policy, PolicyAcknowledgement, Audit, ComplianceIssue), social engagement (CSRActivity, Challenge, Reward, Badge), and AI persistence (AIConversation, AIMessage).',
        'Built ai.service.js and ai.controller.js to aggregate live database totals (CO2e sum, open compliance issues, active goals, historical transaction timestamps) into prompts sent to Groq Llama-3.3-70B.',
        'Implemented authenticated document upload pipeline using Multer, pdf-parse, and Tesseract.js OCR (removing unauthenticated static /uploads exposure) to persist extracted text into PostgreSQL.',
        'Packaged the backend with a multi-service Docker Compose setup pairing postgres:15 with node:18-alpine using fail-closed JWT_SECRET and required POSTGRES_PASSWORD env variables.',
      ],
      backendResponsibilities: [
        'Express server with Helmet, CORS, compression, Morgan logging, JWT protection middleware, and Swagger UI docs.',
        'Carbon emissions calculator resolving product profiles or emission factors into CO2e and Scope values.',
        'ESG score heuristic combining Environmental, Social, and Governance sub-metrics, plus PDFKit/CSV report generation.',
        'Socket.io initialization and room subscription handler (joinRoom) alongside database AuditLog capture.',
      ],
      frontendResponsibilities: [
        'React 19 + Vite workspace configured with VITE_API_URL and VITE_SOCKET_URL integrating live backend auth, dashboard KPIs, AI advisor drawer, OCR upload, and explicit Live API vs. Sample Workspace status banners.',
        'Interactive ESG modules initialized with rich client datasets for CSR, challenges, compliance, and carbon views.',
      ],
      databaseDesign:
        'Relational PostgreSQL schema managed via Prisma ORM with soft-delete flags (isDeleted), foreign-key constraints across User/Department/Transaction/Audit entities, and JSON columns for OCR raw text, reports, and audit metadata.',
      engineeringDecisions: [
        {
          title: 'Context-Injected LLM Prompts from Relational Aggregates',
          decision: 'Backend controllers aggregate CarbonTransaction, ComplianceIssue, and Goal rows via Prisma before prompting Groq.',
          impact: 'Grounds AI recommendations and risk summaries in actual stored database figures rather than generic chat prompts.',
        },
        {
          title: 'Hybrid OCR Ingestion via Tesseract.js & pdf-parse',
          decision: 'Routed MIME types between pdf-parse for native PDFs and Tesseract.js for raster images in ocr.service.js.',
          impact: 'Avoids external paid OCR API dependencies while running inside the Node container.',
        },
      ],
      verifiedFeatures: [
        '23-model PostgreSQL + Prisma relational data layer verified against isolated PostgreSQL 18 (schema push, seed, login, KPI/dashboard & CRUD) alongside 6/6 node:test security checks',
        'Groq Llama-3.3-70B chat persistence, contextual ESG recommendations, risk summaries, and LLM-generated forecast narratives',
        'Carbon emission calculation service and weighted ESG scoring formula',
        'Image/PDF upload with Tesseract.js / pdf-parse text extraction and PDFKit/CSV report export',
        'Swagger OpenAPI UI (/api-docs), Postman collection, and Docker Compose orchestration for db + api',
      ],
      limitationsAndImprovements: [
        'LLM-generated emissions forecasts pass historical CO2e timestamps to Llama-3.3 as a text prompt rather than using a trained or statistically validated time-series ML model.',
        'Socket.io initializes and handles joinRoom on client connect, but backend controllers do not yet invoke getIO().emit(...) on database writes (such as carbon transaction creation).',
        'Document OCR currently stores only the first 1,000 raw characters (extractedData.rawText) without automated structured metric extraction into ESG tables.',
        'Frontend App.jsx spans 5,300+ lines in one file and uses mockData.js for interactive sub-tabs not yet bound to CRUD endpoints (now flagged by UI data-source banners); Docker Compose covers api + db without a frontend container.',
      ],
      individualContributions: [
        'Authored the backend architecture (`ecosphere-backend` across Prisma schema, Express controllers/services, Groq AI advisor endpoints, Tesseract/PDF OCR controller, Socket.io setup, Swagger, Dockerfile/Compose, and API test scripts) and wired frontend auth, dashboard, AI drawer, socket connection, and document upload calls (17 of 23 commits).',
      ],
      contributors: [
        {
          name: 'Venkat Marthala',
          github: 'https://github.com/Venkatreddy71',
          commits: 17,
          scope: 'Backend architecture, Prisma/PostgreSQL schema, Groq AI service, OCR/document upload, Socket.io config, Docker/Compose, frontend-backend integration.',
        },
        {
          name: 'Harsha Vardhan. P',
          github: 'https://github.com/harsha12886',
          commits: 5,
          scope: 'Primary React frontend client workspace (App.jsx, styling, mockData.js) and README enhancements.',
        },
        {
          name: 'Chidara Sahasra',
          github: 'https://github.com/chidarasahasra',
          commits: 1,
          scope: 'Repository file contributions and collaborative integration.',
        },
        {
          name: 'Krishna Sahithi',
          github: 'https://github.com/krishnasahithisuraboina7',
          commits: 0,
          scope: 'Credited team contributor in project README.',
        },
      ],
      inspectedFiles: [
        'ecosphere-backend/prisma/schema.prisma',
        'ecosphere-backend/src/services/ai.service.js',
        'ecosphere-backend/src/services/ocr.service.js',
        'ecosphere-backend/src/services/carbonCalculator.service.js',
        'ecosphere-backend/src/services/esgCalculator.service.js',
        'ecosphere-backend/src/services/dashboardAnalytics.service.js',
        'ecosphere-backend/src/services/reportGenerator.service.js',
        'ecosphere-backend/src/controllers/ai.controller.js',
        'ecosphere-backend/src/controllers/document.controller.js',
        'ecosphere-backend/src/controllers/environmental.controller.js',
        'ecosphere-backend/src/config/socket.js',
        'ecosphere-backend/Dockerfile',
        'ecosphere-backend/docker-compose.yml',
        'ecosphere-backend/tests/auth.security.test.js',
        'ecosphere-backend/tests/routes.security.test.js',
        'ecosphere-client/src/App.jsx',
      ],
    },
  },
  {
    slug: 'paybridge',
    rank: 3,
    name: 'PayBridge',
    tagline: 'Agentic Cross-Border FX & Bank Spread Comparison Assistant',
    category: 'Agentic AI & FinTech',
    timeline: 'April 2026 · Solo Project',
    collaborative: false,
    collaborationBadge: 'Individual Project (12 Commits)',
    shortDescription:
      'An AI-powered cross-border payment advisory web app pairing an Anthropic Claude multi-step tool-calling agent (with a Groq fallback) and Express FX/comparison tools to help Indian SME exporters inspect live exchange rates and estimated bank spread differences.',
    githubUrl: 'https://github.com/Venkatreddy71/paybridge',
    liveDemoUrl: null,
    liveDemoNote:
      'Local Express + Vite (React 18) application; source code and local setup instructions available on GitHub (no public deployment).',
    techStack: [
      'JavaScript',
      'React 18',
      'Vite 8',
      'Node.js',
      'Express.js',
      'Anthropic Claude SDK',
      'Groq SDK',
      'OpenExchangeRates API',
      'Axios',
      'node:test',
    ],
    verifiedHighlights: [
      '5-iteration Claude Sonnet 4 tool-calling loop across 4 structured financial tools',
      'Clean architectural separation: tool-calling Claude primary vs simple Groq text fallback',
      'Live FX lookup via OpenExchangeRates with open.er-api.com + 60s in-memory cache',
      'Estimated bank markup comparison across 12 Indian bank presets with Indian INR formatting',
      'Mock settlement status tool (PB-001 / PB-002) clearly labeled as demo data',
      'Lazy AI SDK clients, CORS allowlist, input validation, 0 frontend/prod-backend vulns & 5/5 node:test + E2E checks',
    ],
    previewCaption:
      'Agent orchestration routing between Claude tool-calling loops, Groq fallback, and live FX calculation modules.',
    previewSummaryMetrics: [
      { label: 'Primary Agent', value: 'Claude Tool Loop' },
      { label: 'Fallback LLM', value: 'Groq (No Tools)' },
      { label: 'Agent Tools', value: '4 JSON Tools' },
      { label: 'FX Cache TTL', value: '60 Seconds' },
    ],
    architectureNodes: [
      {
        id: 'ui',
        label: 'Conversational React UI',
        sublabel: 'Chat · FxRateCard · BankSpreadTable · SavingsCalc',
        layer: 'client',
        details:
          'Split interface combining live USD/INR widget, bank spread comparison table, manual savings calculator, and conversational chat with prompt suggestion chips.',
        sourceFiles: ['frontend/src/pages/App.jsx', 'frontend/src/utils/api.js', 'frontend/src/components/SavingsCalculator.jsx'],
      },
      {
        id: 'orchestrator',
        label: 'Claude Tool Orchestrator',
        sublabel: 'claude-sonnet-4 · Up to 5 tool_use loops',
        layer: 'engine',
        details:
          'Primary path sends conversation + 4 JSON schemas to Anthropic Claude. Executes requested tool_use blocks and returns structured tool_result payloads until end_turn.',
        sourceFiles: ['agent/agent.js', 'agent/tools.js', 'agent/prompt.js'],
      },
      {
        id: 'fallback',
        label: 'Groq Direct Fallback',
        sublabel: 'llama-3.3-70b-versatile · Plain completion',
        layer: 'api',
        details:
          'When Anthropic API errors or lacks credentials, catch block invokes Groq chat completions with the system prompt directly (no tool execution or live FX lookup).',
        sourceFiles: ['agent/agent.js'],
      },
      {
        id: 'tools',
        label: 'Financial Tool Modules',
        sublabel: 'fxTool · banksTool · savingsTool · paymentTool',
        layer: 'data',
        details:
          'Fetches live rates (OpenExchangeRates / open.er-api.com / fallback table), computes estimated bank vs 0.5% spread INR amounts, and reads mock settlement stages.',
        sourceFiles: ['backend/tools/fxTool.js', 'backend/tools/banksTool.js', 'backend/tools/savingsTool.js', 'backend/tools/paymentTool.js'],
      },
    ],
    architectureEdges: [
      { from: 'ui', to: 'orchestrator', label: 'POST /api/agent/chat' },
      { from: 'orchestrator', to: 'tools', label: 'Claude tool_use → tool_result' },
      { from: 'orchestrator', to: 'fallback', label: 'Catch on Anthropic Error' },
      { from: 'tools', to: 'ui', label: 'INR Breakdown & Estimates' },
    ],
    caseStudy: {
      problemStatement:
        'SME exporters receiving cross-border invoices often face opaque bank FX markups (1.7%–2.3% below interbank) and lack a conversational tool that combines live rates with clear rupee impact estimates.',
      overview:
        'PayBridge is a natural-language cross-border payment advisory prototype. Users describe an invoice or currency query in chat (or use manual calculator widgets), and an Express + Anthropic Claude agent invokes dedicated FX and comparison tools to compute estimated INR payouts.',
      technicalImplementation: [
        'Implemented an iterative agent loop (max 5 iterations) in agent/agent.js using @anthropic-ai/sdk (claude-sonnet-4-20250514) with lazy AI SDK initialization so FX and calculator endpoints boot cleanly even when AI keys are unset.',
        'Added graceful exception fallback to groq-sdk (llama-3.3-70b-versatile) when Anthropic requests fail—explicitly returning plain text without tool execution.',
        'Built fxTool.js with a 3-tier rate lookup: OpenExchangeRates API (when OPENEXCHANGE_APP_ID is configured), free open.er-api.com endpoint, and static reference fallback rates, backed by a 60-second in-memory cache.',
        'Implemented Indian rupee comma formatting (₹1,23,456), configurable CORS_ORIGIN / CLIENT_URL allowlists, and strict route input validation across savingsTool.js, banksTool.js, and Express API handlers.',
      ],
      backendResponsibilities: [
        'Express server exposing /api/agent/chat, /api/fx/rate, /api/fx/banks, /api/payment/calculate, /api/payment/compare-banks, and /api/payment/status/:id with CORS allowlist and request size limits.',
        'Validation of chat message arrays and calculation parameters, request logging, and health endpoint (/health).',
      ],
      frontendResponsibilities: [
        'React 18 + Vite UI configured via VITE_API_URL with live FX Rate Card, Bank Spread Table, interactive Savings Calculator, and conversational Chat panel with suggestion chips.',
      ],
      databaseDesign:
        'Stateless prototype using in-memory FX caching (60s TTL), static bank spread configuration maps, and a mock payment dictionary (MOCK_PAYMENTS) for settlement status lookups—no persistent database.',
      engineeringDecisions: [
        {
          title: 'Multi-Tier FX Rate Resolution with 60s Cache',
          decision: 'Layered OpenExchangeRates → open.er-api.com → static fallback rates behind a 60-second cache.',
          impact: 'Keeps the advisory flow responsive within free API rate limits and resilient to third-party timeouts.',
        },
        {
          title: 'Explicit Claude vs. Groq Capability Separation',
          decision: 'Configured Anthropic Claude for structured tool calling while using Groq as a non-tool conversational fallback.',
          impact: 'Ensures UI never hangs on Anthropic outages while clearly differentiating tool-backed responses from plain LLM completions.',
        },
      ],
      verifiedFeatures: [
        'Claude Sonnet 4 multi-turn tool orchestration loop (get_fx_rate, calculate_savings, compare_all_banks, get_payment_status)',
        'Automatic Groq fallback returning direct conversational guidance when Anthropic fails',
        'Live interbank FX fetching with 60s cache and multi-bank estimated spread comparison',
        'Standalone REST endpoints for manual calculator & bank spread table widgets',
        'Mock payment status tracker (PB-001, PB-002) with explicit demo disclaimer',
        'Verified 5/5 backend node:test checks, CORS allowlist isolation, Vite build (0 npm audit advisories), and Playwright local E2E flow',
      ],
      limitationsAndImprovements: [
        'Application is a local advisory prototype only: it does not execute real cross-border payments, integrate banking rails, or guarantee financial savings.',
        'Groq fallback does not pass TOOL_DEFINITIONS, so fallback replies cannot invoke live FX or calculator tools; static bank spreads (1.7%–2.3%) and mock payment statuses (PB-001, PB-002) are simulated.',
      ],
      individualContributions: [
        'Designed and implemented the repository across Claude/Groq orchestration, Express routes/tools, Vite + React 18 UI, CORS/input validation hardening, and node:test checks.',
      ],
      contributors: [
        {
          name: 'Venkat Marthala',
          github: 'https://github.com/Venkatreddy71',
          commits: 12,
          scope: 'Full-stack architecture, Claude/Groq orchestration, FX & savings tools, and React UI.',
        },
      ],
      inspectedFiles: [
        'agent/agent.js',
        'agent/tools.js',
        'agent/prompt.js',
        'backend/server.js',
        'backend/routes/agent.js',
        'backend/routes/fx.js',
        'backend/routes/payment.js',
        'backend/tools/fxTool.js',
        'backend/tools/banksTool.js',
        'backend/tools/savingsTool.js',
        'backend/tools/paymentTool.js',
        'backend/tests/payment.test.js',
        'frontend/src/pages/App.jsx',
        'frontend/src/utils/api.js',
        'frontend/vite.config.mjs',
      ],
    },
  },
  {
    slug: 'retail-data-pipeline',
    rank: 4,
    name: 'Retail Data Pipeline',
    tagline: 'Python ETL Auto-Mapper, MySQL Star Schema & Streamlit BI Dashboard',
    category: 'Data Engineering & Analytics',
    timeline: 'July 2026 · Solo Project',
    collaborative: false,
    collaborationBadge: 'Individual Project (6 Commits)',
    shortDescription:
      'A Python data engineering pipeline and Streamlit application that maps messy retail CSV uploads via fuzzy schema matching, cleans duplicates and mixed dates with Pandas, loads normalized records into a MySQL Star Schema (fact_sales + 3 dimensions), and powers interactive Plotly executive dashboards.',
    githubUrl: 'https://github.com/Venkatreddy71/retail-data-pipeline',
    liveDemoUrl: null,
    liveDemoNote:
      'Python ETL scripts, SQL Star Schema, and Streamlit + Plotly dashboard designed for local execution on synthetic or uploaded CSV datasets (no public deployment).',
    techStack: [
      'Python 3',
      'Pandas',
      'NumPy',
      'MySQL',
      'SQL (DDL & Window Functions)',
      'Streamlit',
      'Plotly',
      'unittest & Streamlit AppTest',
    ],
    verifiedHighlights: [
      'Fuzzy dynamic schema auto-mapper normalizing varied CSV column headers',
      'Deduplication, currency-string stripping, mixed-date parsing & synthetic column fallback',
      'Relational Star Schema (fact_sales linked to dim_customers, dim_products, dim_regions)',
      '11 analytical SQL queries including LAG() MoM growth, RFM segmentation & 7-day moving average',
      'Sanitized DB errors, Pandas 3 cleaner compatibility, isolated MySQL 8.0 & Streamlit AppTest (3/3 checks)',
    ],
    previewCaption:
      '4-stage data flow from raw CSV ingestion and Pandas auto-mapping into a MySQL Star Schema and Plotly BI.',
    previewSummaryMetrics: [
      { label: 'Schema Model', value: 'Star (1 Fact, 3 Dim)' },
      { label: 'Synthetic Sample', value: '10,000 Rows' },
      { label: 'SQL Queries', value: '11 Analytical Views' },
      { label: 'BI Cache TTL', value: '600s Streamlit' },
    ],
    architectureNodes: [
      {
        id: 'source',
        label: 'Raw CSV / Generator',
        sublabel: 'generate_data.py (10k messy rows) or Upload',
        layer: 'client',
        details:
          'Accepts arbitrary CSV uploads in Streamlit or generates 10,000 synthetic retail rows with ~10% mixed dates, ~5% nulls, ~3% duplicates, and ~2% currency strings.',
        sourceFiles: ['etl/generate_data.py', 'dashboard.py'],
      },
      {
        id: 'clean',
        label: 'Pandas Auto-Mapper & Cleaner',
        sublabel: 'etl/clean.py · Fuzzy Map · Type & Date Fix',
        layer: 'engine',
        details:
          'Maps input headers via exact and substring aliases, removes duplicates, strips $ symbols, parses mixed date formats to YYYY-MM-DD, and synthesizes placeholder defaults for absent columns.',
        sourceFiles: ['etl/clean.py'],
      },
      {
        id: 'warehouse',
        label: 'MySQL Star Schema',
        sublabel: 'dim_customers · dim_products · dim_regions · fact_sales',
        layer: 'data',
        details:
          'Initializes dimension and fact tables with foreign keys, deduplicates dimension inserts via INSERT IGNORE, maps natural keys to surrogate IDs, and batch-loads facts via executemany.',
        sourceFiles: ['sql/schema.sql', 'etl/load_to_mysql.py'],
      },
      {
        id: 'bi',
        label: 'SQL Analytics & Streamlit BI',
        sublabel: 'Plotly Bar/Donut/Line + 11 Window/RFM Queries',
        layer: 'api',
        details:
          'Queries MySQL via st.cache_data(ttl=600) to render KPI metrics, Category Bar, Region Donut, and Monthly Revenue Line charts, complemented by 11 SQL window/CTE queries.',
        sourceFiles: ['dashboard.py', 'sql/analysis_queries.sql'],
      },
    ],
    architectureEdges: [
      { from: 'source', to: 'clean', label: 'Raw CSV Input' },
      { from: 'clean', to: 'warehouse', label: 'Standardized CSV → Surrogate Lookup' },
      { from: 'warehouse', to: 'bi', label: 'Cached SQL Queries' },
    ],
    caseStudy: {
      problemStatement:
        'Ad-hoc retail CSV exports often arrive with inconsistent column names, duplicate records, string-formatted currencies, mixed date styles, and missing attributes that break direct SQL ingestion and BI reporting.',
      overview:
        'Retail Data Pipeline implements an interactive Extract-Transform-Load workflow in Python backed by a MySQL Star Schema and a Streamlit + Plotly dashboard connected to cloud or local MySQL.',
      technicalImplementation: [
        'Built generate_data.py to create a 10,000-row synthetic retail benchmark deliberately injected with ~10% mixed date formats, ~5% nulls, ~3% duplicates, and ~2% $-prefixed sales amounts.',
        'Implemented Pandas 3-compatible clean.py with a 2-pass exact + fuzzy alias mapper (e.g., mapping revenue/total/price → sales_amount), duplicate removal, currency sanitization, mixed-format pd.to_datetime standardization, and placeholder defaults for missing columns.',
        'Built load_to_mysql.py with sanitized SQL error reporting (no raw connection details exposed in Streamlit), unique INSERT IGNORE dimension loads, in-memory surrogate lookup maps, and cursor.executemany() fact inserts.',
        'Supported local .env configuration and Streamlit secrets.toml lookups (including DB_PORT defaulting to 3306) for MySQL connectivity.',
      ],
      backendResponsibilities: [
        'Python ETL modules (generate_data.py, clean.py, load_to_mysql.py) handling schema detection, cleaning, and relational warehouse loading.',
        'SQL DDL defining primary keys, unique constraints, and cascading foreign keys, plus 11 analytical queries using CTEs, LAG(), RANK(), DATEDIFF RFM rules, and 7-day moving windows.',
      ],
      frontendResponsibilities: [
        'Streamlit sidebar CSV uploader + on-demand "Run ETL Pipeline" action clearing st.cache_data upon successful MySQL load.',
        'Executive KPI cards (Total Revenue, Total Profit, Total Orders) and Plotly Express visualizations (Category Bar, Region Donut, Monthly Trend Line).',
      ],
      databaseDesign:
        'Star Schema in MySQL: central fact_sales (sales_id, order_id, order_date, customer_id, product_id, region_id, sales_amount, quantity, profit) referencing dim_customers, dim_products, and dim_regions.',
      engineeringDecisions: [
        {
          title: 'Two-Stage Exact + Fuzzy Schema Mapper',
          decision: 'Prioritized normalized exact column matches before falling back to substring alias checks across 9 target schema columns.',
          impact: 'Allows heterogeneous CSV files to flow through the same cleaning and Star Schema loader without crashing on column renames.',
        },
        {
          title: 'In-Memory Dimension Lookup Maps Before Fact Bulk Insert',
          decision: 'Loaded unique dimensions via INSERT IGNORE, fetched ID lookup maps once, and inserted fact rows with executemany().',
          impact: 'Eliminates per-row SELECT round-trips when loading 10,000+ rows into remote cloud MySQL.',
        },
      ],
      verifiedFeatures: [
        'Synthetic messy retail CSV generator for reproducible ETL validation',
        'Fuzzy schema auto-mapper, duplicate elimination, currency cleanup, and YYYY-MM-DD date normalization',
        'MySQL Star Schema DDL (fact_sales + dim_customers, dim_products, dim_regions)',
        '11 analytical SQL queries covering MoM LAG() growth, cumulative revenue, category ranking, RFM segmentation, and moving averages',
        'Streamlit UI with CSV upload, on-demand ETL execution, st.secrets / DB_PORT support, synthetic dataset disclosures, and Plotly visualizations',
        'Verified 3/3 unittest & Streamlit AppTest checks plus isolated MySQL 8.0 star-schema load (200 synthetic rows) and 11/11 SQL query execution',
      ],
      limitationsAndImprovements: [
        'Missing input columns trigger synthetic placeholder generation in clean.py (e.g., random 10–500 sales_amount or 15% mock profit); outputs from partial CSVs are demonstration placeholders rather than genuine business accounting.',
        'ETL runs on-demand when a user clicks "Run ETL Pipeline" in Streamlit—there is no cron, Airflow, or automated background scheduling.',
        'Loading repeated CSVs appends new rows into fact_sales rather than performing idempotent upsert on order_id; adding upsert/chunked batching and separate dim_date table would strengthen production readiness.',
      ],
      individualContributions: [
        'Designed and implemented the Python ETL scripts, MySQL Star Schema, SQL analytical queries, Streamlit/Plotly dashboard, synthetic data notices, and unittest/AppTest suite.',
      ],
      contributors: [
        {
          name: 'Venkat Marthala',
          github: 'https://github.com/Venkatreddy71',
          commits: 6,
          scope: 'Python ETL scripts, MySQL Star Schema, SQL analytical queries, and Streamlit/Plotly dashboard.',
        },
      ],
      inspectedFiles: [
        'etl/generate_data.py',
        'etl/clean.py',
        'etl/load_to_mysql.py',
        'sql/schema.sql',
        'sql/analysis_queries.sql',
        'dashboard.py',
        'requirements.txt',
        'tests/test_clean.py',
      ],
    },
  },
];
