# GitHub Account & Repository Analysis Report

**GitHub Account:** [`Venkatreddy71`](https://github.com/Venkatreddy71)  
**Inspection Date:** December 28, 2026  
**Authoritative Resume Cross-Reference:** `venkat marthala.pdf` (located in `d:\venkat\portfolio`)  
**Policy & Scope Note:** Only public repositories and public API metadata were inspected. Committed `.env` files in legacy/collaborative repos were deliberately left unread and excluded from analysis.

---

## 1. Complete Public Repository Inventory (12 Repositories)

Rechecked against `https://api.github.com/users/Venkatreddy71/repos?per_page=100&type=owner` on 2026-12-28:

| # | Repository | Primary Language | Commits / Authors | Status & Portfolio Decision |
|---|---|---|---|---|
| 1 | [`Peoplepay360`](https://github.com/Venkatreddy71/Peoplepay360) | JavaScript | 8 commits (`Venkatreddy71`: 6, `krishnasahithisuraboina7`: 2) | **Featured Project #1 (Flagship)** — Full-stack MERN HR & payroll system |
| 2 | [`EcoSphere`](https://github.com/Venkatreddy71/EcoSphere) | JavaScript | 23 commits (`Venkatreddy71`: 17, `Harsha Vardhan. P`: 5, `chidarasahasra`: 1) | **Featured Project #2** — Collaborative full-stack ESG & AI platform |
| 3 | [`paybridge`](https://github.com/Venkatreddy71/paybridge) | JavaScript | 12 commits (`Venkatreddy71`: 12) | **Featured Project #3** — Agentic AI cross-border FX advisory app |
| 4 | [`retail-data-pipeline`](https://github.com/Venkatreddy71/retail-data-pipeline) | Python | 6 commits (`Venkatreddy71`: 6) | **Featured Project #4** — Python ETL pipeline, MySQL star schema & Streamlit BI |
| 5 | [`DSA`](https://github.com/Venkatreddy71/DSA) | Java | 55 commits (`Venkatreddy71`: 55, via LeetHub v2) | **Coding Practice Section** — 12 solved LeetCode problems in Java |
| 6 | [`Venkatreddy71.github.io`](https://github.com/Venkatreddy71/Venkatreddy71.github.io) | JavaScript / HTML / CSS | 35 commits (`Venkatreddy71`: 35) | **Existing GitHub Pages Site (Preserve)** — Early HTML/CSS/JS/Node coursework (`Lorem ipsum` template + `node-app`, `Nodejs-modules`) |
| 7 | [`Venkatreddy71`](https://github.com/Venkatreddy71/Venkatreddy71) | Markdown | 7 human + 1 bot commits | **GitHub Profile README Config** — Verified links to LinkedIn, LeetCode, email; note outdated `odoo-hackathon` URL for PeoplePay360 |
| 8 | [`contacts-frontend`](https://github.com/Venkatreddy71/contacts-frontend) | JavaScript / CSS | 3 commits (`Venkatreddy71`: 3) | **Excluded** — Incomplete 47-line React practice stub (`[]` spread state mismatch) |
| 9 | [`contacts-backend`](https://github.com/Venkatreddy71/contacts-backend) | JavaScript | 2 commits (`Venkatreddy71`: 2) | **Excluded** — Incomplete 17-line Express stub (single `POST /` logging body without response or persistence) |
| 10 | [`my-project`](https://github.com/Venkatreddy71/my-project) | JavaScript | 2 commits (`mahesh-akkala`: 1, `saithanmaideekonda718-ai`: 1; 0 commits by `Venkatreddy71`) | **Excluded** — Course feedback app containing zero commits authored by Venkat; also contains tracked `backend/.env` |
| 11 | [`iov-blockchain`](https://github.com/Venkatreddy71/iov-blockchain) | None | 0 commits, 0 files | **Excluded** — Empty repository |
| 12 | [`coding-solutions-to-github`](https://github.com/Venkatreddy71/coding-solutions-to-github) | None | 0 commits, 0 files | **Excluded** — Empty repository |

---

## 2. Detailed Project Verification

### Project 1 — `Peoplepay360` (Flagship)
- **Repository:** `https://github.com/Venkatreddy71/Peoplepay360`
- **Source Files Inspected:**
  - `package.json`, `server/package.json`, `client/package.json`
  - `server/server.js`, `docs/architecture.md`, `docs/demo-flow.md`
  - `server/controllers/authController.js`, `contractController.js`, `attendanceController.js`, `timeOffController.js`, `payrollController.js`, `payrunController.js`, `dashboardController.js`
  - `server/services/payrollEngine.js`, `emailService.js`, `pdfService.js`, `seedService.js`
  - `server/utils/expressionParser.js`
  - `server/middleware/authMiddleware.js`, `roleMiddleware.js`
  - `server/models/User.js`, `Contract.js`, `EmailOutbox.js`, `PayrollAlert.js`, `ActivityLog.js` (plus verified all 17 model files in `server/models/`)
  - `server/tests/payroll.test.js`
  - `client/src/App.jsx`, `client/src/pages/Login.jsx`
- **Verified Technologies:**
  - Frontend: React `^18.2.0`, Vite `^5.2.8`, React Router DOM `^6.22.3`, Tailwind CSS `^3.4.3`, Recharts `^2.12.5`, Lucide React `^0.368.0`, Axios `^1.6.8`.
  - Backend: Node.js, Express `^4.19.2`, Mongoose `^8.3.1` (MongoDB), `jsonwebtoken` `^9.0.2`, `bcryptjs` `^2.4.3`, `pdfkit` `^0.15.0`, `nodemailer` `^10.0.0`, `express-validator` `^7.1.0`.
  - Testing: Jest `^29.7.0` + Supertest `^7.0.0` (2 integration tests in `server/tests/payroll.test.js`).
- **Verified Features:**
  - **17 Mongoose Models:** `ActivityLog`, `Attendance`, `Contract`, `Department`, `EmailOutbox`, `Employee`, `JobPosition`, `PayrollAlert`, `Payrun`, `Payslip`, `SalaryRule`, `SalaryStructure`, `TimeOffAllocation`, `TimeOffRequest`, `TimeOffType`, `User`, `WorkingSchedule`.
  - **RBAC & HR Provisioning:** `protect` JWT verification + `authorize(...roles)` middleware (`UNASSIGNED`, `ADMIN`, `HR_MANAGER`, `PAYROLL_USER`, `HR_PAYROLL_MANAGER`, `EMPLOYEE`). Frontend `Login.jsx` removes public signup and displays an HR-provisioning notice plus quick demo role buttons. Backend `POST /api/auth/users` creates users and calls `sendCredentialsEmail`.
  - **Contract Overlap Guard:** `Contract.checkOverlap` checks `(newStart <= existingEnd && newEnd >= existingStart)` on `RUNNING` contracts in `contractController.js` before creation/update.
  - **Safe Formula Payroll Engine:** `payrollEngine.js` resolves contracts, attendance, and approved leaves, then executes sorted `SalaryRule` entries (`FIXED`, `PERCENTAGE`, `FORMULA`). Formulas are evaluated by `expressionParser.js` using a custom Shunting-yard / RPN arithmetic parser (no `eval()` or `Function()`).
  - **5-Step Payrun Workflow:** `previewPayrun` (no DB write) -> `createPayrun` (`DRAFT`) -> `computePayrun` (`COMPUTE`) -> `validatePayrun` (`VALIDATE` + bank/attendance `PayrollAlert` checks) -> `markPaidPayrun` (`PAID`) -> `sendPayslips` (`DISPATCHED`).
  - **PDF Payslips:** `pdfService.js` streams A4 PDF payslips using PDFKit with `INR` ASCII formatting.
  - **Attendance & Leave:** Check-in/check-out open-session guards, auto-flagging >16h unclosed sessions as `MISSING_CHECKOUT`, HR correction with mandatory `correctionReason` & `ActivityLog`, and automatic leave-balance deduction on `approveRequest`.
  - **Role-Specific Dashboards:** `dashboardController.js` serves an Employee self-service view vs. Management Command Center with department/type filtering and MongoDB aggregation pipelines.
- **Misleading Claims / Nuances Found in Code:**
  - **Payslip Email Delivery vs. Outbox Records:** `payrunController.js` (`sendPayslips`) creates `EmailOutbox` DB documents with `status: 'DISPATCHED'` but **does not call `emailService.sendEmail()`** — actual `nodemailer` SMTP transport is only invoked in `createUser` (`sendCredentialsEmail`), and falls back to console logging (`SIMULATED EMAIL DISPATCH`) when `SMTP_USER`/`SMTP_PASS` are absent.
  - **Salary Disbursement:** `markPaidPayrun` updates DB status to `PAID` and logs an `ActivityLog` entry; no banking/payment rail integration exists.
  - **Public Registration Endpoint:** `Login.jsx` removed signup UI, while `POST /api/auth/register` remains active on the backend (hardcoding `role: 'UNASSIGNED'` and `status: 'PENDING_APPROVAL'` so HR must approve via `assignUserRole`).
  - **Schema Enum Gaps:** `authController.js` logs `action: 'USER_CREATED_AND_MAILED'` and `payrollEngine.js` logs `type: 'MISSING_SALARY_STRUCTURE'`, though neither enum value is listed in `ActivityLog.js` / `PayrollAlert.js`.
  - **Demo Data:** `seedService.js` seeds 50 synthetic employees (`EMP001` Arav Mehta, etc.), 5 departments, 5 monthly payruns (Apr–Aug 2026), and 250 demo payslips. Also `dashboardController.js` builds `headcountTrend` and `attendanceOverview` charts using derived/synthetic weekday baselines.
- **Contributors:**
  - `Venkatreddy71` (6 commits): Core MERN architecture, backend models/controllers/services, JWT/RBAC, payroll engine, `emailService.js`, `pdfService.js`, `seedService.js`, initial & revised docs.
  - `krishnasahithisuraboina7` (2 commits): Calendar UI updates across `Attendance.jsx`, `Contracts.jsx`, `CreatePayrunWizard.jsx`, `Employees.jsx`, `TimeOff.jsx`, `index.css`, and README repo link fix.

---

### Project 2 — `EcoSphere` (Collaborative)
- **Repository:** `https://github.com/Venkatreddy71/EcoSphere`
- **Source Files Inspected:**
  - `README.md`, `ecosphere-backend/package.json`, `ecosphere-client/package.json`
  - `ecosphere-backend/prisma/schema.prisma`, `Dockerfile`, `docker-compose.yml`, `server.js`, `app.js`
  - `ecosphere-backend/src/config/socket.js`, `src/routes/api.router.js`, `src/routes/ai.routes.js`
  - `ecosphere-backend/src/controllers/ai.controller.js`, `auth.controller.js`, `document.controller.js`, `environmental.controller.js`
  - `ecosphere-backend/src/services/ai.service.js`, `audit.service.js`, `carbonCalculator.service.js`, `dashboardAnalytics.service.js`, `esgCalculator.service.js`, `ocr.service.js`, `reportGenerator.service.js`
  - `ecosphere-backend/test-ai.js`, `test-controller.js`, `test-frontend.js`
  - `ecosphere-client/src/App.jsx` (5,391 lines), `ecosphere-client/src/data/mockData.js`
- **Verified Technologies:**
  - Frontend: React `^19.2.7`, Vite `^8.1.1`, `socket.io-client` `^4.8.3`, custom CSS.
  - Backend: Node.js (ESM), Express `^4.19.2`, Prisma `^5.12.1` + PostgreSQL (`postgres:15` in Compose), `groq-sdk` `^1.3.0` (`llama-3.3-70b-versatile`), `@google/generative-ai` (listed in `package.json`), `socket.io` `^4.8.3`, `tesseract.js` `^7.0.0`, `pdf-parse` `^2.4.5`, `pdfkit` `^0.15.0`, `json2csv`, `jsonwebtoken`, `bcryptjs`, `helmet`, `swagger-ui-express`, Docker & Docker Compose.
- **Verified Features:**
  - **Relational Database Schema:** 19 Prisma models (`User`, `Department`, `Category`, `EmissionFactor`, `ProductProfile`, `CarbonTransaction`, `Goal`, `CSRActivity`, `CSRParticipation`, `Challenge`, `ChallengeParticipation`, `Reward`, `Badge`, `Policy`, `PolicyAcknowledgement`, `Audit`, `ComplianceIssue`, `Notification`, `Report`, `AIConversation`, `AIMessage`, `AuditLog`, `Document` — actually 23 models!).
  - **AI ESG Advisor (`ai.service.js` + `ai.controller.js`):** Authenticated endpoints `/api/ai/chat`, `/recommend`, `/risk`, `/forecast` query PostgreSQL aggregates (`CarbonTransaction`, `ComplianceIssue`, `Goal`) and prompt Groq `llama-3.3-70b-versatile`, persisting multi-turn history in `AIConversation`/`AIMessage`.
  - **ESG & Carbon Heuristics:** `carbonCalculator.service.js` computes `co2e` from `ProductProfile` / `EmissionFactor`; `esgCalculator.service.js` computes weighted ESG scores `(0.4 * Env + 0.3 * Soc + 0.3 * Gov)`.
  - **Document Upload & OCR (`document.controller.js` + `ocr.service.js`):** Uses `multer`, `tesseract.js`, and `pdf-parse` to extract raw text from images/PDFs and saves up to 1,000 characters in `Document.extractedData.rawText`.
  - **Containerization & API Docs:** `Dockerfile` (`node:18-alpine`) + `docker-compose.yml` (`postgres:15` + `api`), Swagger UI at `/api-docs`, Postman collection, and `auditLogger` middleware.
- **Misleading Claims / Nuances Found in Code:**
  - **Real-Time Socket Broadcasts:** `socket.js` initializes Socket.io and handles `joinRoom`, and `App.jsx` connects and joins `'enterprise-esg'`, **but no backend controller invokes `getIO()` or emits `transaction_added`** as described in the README.
  - **Forecasting Method:** `getForecast` sends transaction JSON to Groq's Llama-3.3-70B LLM as a prompt rather than running a statistically validated time-series ML model.
  - **Document OCR Depth:** `document.controller.js` extracts raw text only (`rawText.substring(0, 1000)`) without structured metric parsing or LLM extraction, despite importing `aiService`.
  - **Frontend Hybrid State:** `ecosphere-client/src/App.jsx` makes live `fetch` calls to `/api/auth/*`, `/api/dashboard/summary`, `/api/dashboard/kpis`, `/api/ai/*`, and `/api/documents/upload`, while initializing ESG tables/views from `src/data/mockData.js`.
  - **Docker Compose Completeness:** `docker-compose.yml` orchestrates `db` (PostgreSQL) and `api` (backend), without a frontend service container or `GROQ_API_KEY` env entry in `docker-compose.yml`.
- **Collaboration & Personal Contribution Evidence:**
  - Git history (`23` commits):
    - `Venkatreddy71` (17 commits): Initial frontend Vite scaffold, complete `ecosphere-backend` implementation (`4ea1962`), AI/OCR/Swagger/Socket/Docker integration (`c449c41`), `.env`/untracking cleanup (`4a72b2a`), and final frontend-backend AI/auth/socket integration (`4a27d82`) + test scripts (`test-ai.js`, `test-controller.js`, `test-frontend.js`).
    - `Harsha Vardhan. P` (`harsha12886`, 5 commits): Client UI implementation (`ecosphere-client/src/App.jsx`, `mockData.js`, `index.css`) and README enhancements.
    - `chidarasahasra` (1 commit): File upload additions.
    - README also lists `krishnasahithisuraboina7` (`Krishna Sahithi`) as an author.
  - **Portfolio Attribution:** Explicitly label EcoSphere as a **4-member collaborative project** and attribute Venkat's contributions to backend architecture, PostgreSQL/Prisma schema, Groq AI advisor integration, OCR endpoint, Socket.io setup, Docker packaging, and backend-client wiring.

---

### Project 3 — `paybridge`
- **Repository:** `https://github.com/Venkatreddy71/paybridge`
- **Listed Demo URL:** `https://paybridge-xi.vercel.app/`
- **Live Demo Verification Result (CRITICAL):**
  - `https://paybridge-xi.vercel.app/` returns HTTP `200`, **but currently serves an unrelated Next.js corporate staffing website ("PayBridge Services LLP", `admin@paybridgeservices.com`, `+91 97485 63569`)**, NOT Venkat's React cross-border FX assistant!
  - Meanwhile, the backend URL referenced in `frontend/src/utils/api.js` (`https://paybridge-ntwu.onrender.com/api`) returns HTTP `503` (`x-render-routing: hibernate-pending-wake` — sleeping Render free-tier service).
  - **Decision:** **DO NOT display a Live Demo button** pointing to `paybridge-xi.vercel.app` until the user provides an active verified deployment URL.
- **Source Files Inspected:**
  - `package.json`, `backend/package.json`, `frontend/package.json`, `frontend/vercel.json`
  - `agent/agent.js`, `agent/tools.js`, `agent/prompt.js`
  - `backend/server.js`, `backend/routes/agent.js`, `fx.js`, `payment.js`
  - `backend/tools/fxTool.js`, `banksTool.js`, `savingsTool.js`, `paymentTool.js`
  - `frontend/src/pages/App.jsx`, `frontend/src/utils/api.js`
- **Verified Technologies:**
  - Frontend: React `^18.2.0` (Create React App `react-scripts` `5.0.1`), Axios `^1.6.0`.
  - Backend & Agent: Node.js, Express `^4.18.2`, `@anthropic-ai/sdk` (`^0.88.0` root / `^0.20.9` backend), `groq-sdk` (`^1.1.2` root), Axios, OpenExchangeRates API (with `open.er-api.com` no-auth fallback and static reference fallback).
- **Verified Features & Architectural Nuances:**
  - **Anthropic Claude Tool-Calling Loop (`agent/agent.js`):** Calls `claude-sonnet-4-20250514` with up to 5 tool-use iterations across 4 defined tools (`get_fx_rate`, `calculate_savings`, `compare_all_banks`, `get_payment_status`).
  - **Distinction Between Claude & Groq Fallback:** If the Anthropic call throws (e.g., quota/API error/missing key), `runAgent` catches and calls Groq (`llama-3.3-70b-versatile`) **without tool definitions** (`toolResults: []`) — returning a direct conversational LLM reply rather than executing live tool lookups.
  - **FX & Bank Comparison:** `fxTool.js` queries OpenExchangeRates (`OPENEXCHANGE_APP_ID`), falls back to `open.er-api.com/v6/latest/{currency}`, caches for 60s, and falls back to static reference rates (`USD: 83.82`, etc.). `banksTool.js` & `savingsTool.js` compare hardcoded estimated bank spreads (1.7%–2.3%) against a hypothetical 0.5% PayBridge spread with Indian Rupee formatting.
  - **Simulated Settlement Lookup:** `paymentTool.js` looks up static `MOCK_PAYMENTS` (`PB-001`, `PB-002`, `latest`) with explicit note: `"Demo data — in production this would reflect real settlement status"`. No real money movement occurs.
  - **Minor Package Note:** `groq-sdk` is declared in root `package.json` rather than `backend/package.json` (which works locally via Node parent `node_modules` resolution, though deploying `backend/` standalone requires moving `groq-sdk` into `backend/package.json`).
- **Contributors:** `Venkatreddy71` (12/12 commits).

---

### Project 4 — `retail-data-pipeline`
- **Repository:** `https://github.com/Venkatreddy71/retail-data-pipeline`
- **Listed Demo URL:** `https://venkatreddy71-retail-data-pipeline-dashboard-jiexkt.streamlit.app/`
- **Live Demo Verification Result:**
  - Verified in headless Edge on 2026-12-28: Streamlit Cloud serves the app endpoint (`200`), currently in Streamlit Community Cloud's inactivity sleep state (*"Zzzz This app has gone to sleep due to inactivity. Would you like to wake it back up?"*).
  - **Decision:** Keep Live Demo link configurable (`status: 'sleeping'` / optional button with clear Streamlit Cloud sleep note, or confirm with user whether to wake it prior to publishing).
- **Source Files Inspected:**
  - `README.md`, `requirements.txt`, `dashboard.py`
  - `etl/generate_data.py`, `etl/clean.py`, `etl/load_to_mysql.py`
  - `sql/schema.sql`, `sql/analysis_queries.sql`
- **Verified Technologies:**
  - Python 3, `pandas`, `numpy`, `mysql-connector-python`, `python-dotenv`, `streamlit`, `plotly`.
- **Verified Features & Architectural Nuances:**
  - **Synthetic Messy Data Generator (`etl/generate_data.py`):** Generates 10,000 synthetic retail rows with intentional anomalies (~10% inconsistent date strings, ~5% nulls, ~3% duplicate rows, ~2% `$`-prefixed currency strings).
  - **Dynamic Schema Auto-Mapper (`etl/clean.py`):** Maps arbitrary CSV columns via exact + fuzzy alias matching (`order_id`, `order_date`, `customer_name`, `product_name`, `category`, `region`, `sales_amount`, `quantity`, `profit`), removes exact duplicates, strips `$` strings, fills nulls, standardizes dates via `pd.to_datetime(..., format='mixed')`, and **synthesizes missing columns** (e.g., random `sales_amount`, 15% mock `profit`, `'Unknown Customer'`, `datetime.today()`).
  - **Star Schema (`sql/schema.sql` & `etl/load_to_mysql.py`):** Creates `dim_customers`, `dim_products`, `dim_regions`, and `fact_sales` with FK constraints; inserts dimensions (`INSERT IGNORE`) and batch-loads facts via `cursor.executemany()`. Supports Aiven/cloud MySQL via `st.secrets` or `.env`.
  - **SQL Analytics (`sql/analysis_queries.sql`):** 11 analytical queries covering regional/category revenue, top customers, `LAG()` MoM revenue growth, cumulative running sums, `RANK()` top-3 per category, RFM segmentation, profit margins, AOV, and 7-day moving averages.
  - **On-Demand Streamlit BI (`dashboard.py`):** Triggered manually via sidebar CSV upload + "Run ETL Pipeline" button (not a scheduled/cron pipeline); renders KPI metrics and Plotly bar, donut, and line charts using `@st.cache_data(ttl=600)`.
- **Contributors:** `Venkatreddy71` (6/6 commits).

---

### Additional Repositories Summary
- **`DSA` (`55` commits, `Venkatreddy71`):** Automated LeetHub v2 repository containing **12 Java solutions** (`stats.json`: 9 easy, 2 medium, 1 hard; commits spanning Sept–Nov 2026) across Arrays, Strings, Math, Number Theory, Dynamic Programming/Memoization, Recursion, Sliding Window, Simulation, and Priority Queue / Graph Shortest-Path (`4122-earliest-signal-activation-times.java` uses Dijkstra-style `PriorityQueue` + adjacency list!). Showcase in a compact Coding Practice section citing verified topic categories without inventing overall LeetCode rankings or external stats.
- **`contacts-frontend` + `contacts-backend`:** Unfinished learning stub (`17`-line Express POST logger + `47`-line React component). Excluded per quality rule against padding projects with unfinished repositories.
- **`my-project`:** Course feedback MERN app authored solely by `mahesh-akkala` and `saithanmaideekonda718-ai` with zero commits by `Venkatreddy71`. Excluded.
- **`iov-blockchain` & `coding-solutions-to-github`:** Empty (0 commits, 0 files). Excluded.
- **`Venkatreddy71.github.io`:** Existing GitHub Pages repository (`35` commits) containing an unfinished `Lorem ipsum` portfolio page and early HTML/CSS/JS/Node/EJS learning exercises. Must be preserved via backup branch before deploying the new portfolio.

---

## 3. Conflicting & Verified Information Resolution

1. **B.Tech CGPA:** Confirmed as **8.15 / 10** across both the updated resume PDF and portfolio configuration.
2. **Certifications Alignment:** **Java Programming — NPTEL Certified (`04/2025`)** is verified from the resume and displayed publicly. The Ethical Hacking certification slot in `src/data/profile.ts` is kept hidden (`visible: false`) until full issuer, credential ID, date, and verification link details are provided.
3. **Resume Contact Privacy & Assets:** Phone number and photograph are excluded from `public/resume/Venkat_Marthala_Resume.pdf`, while the authentic portrait (`src/assets/venkat-portrait.webp`) is displayed cleanly in the portfolio **About Me** section; original local input files (`passport size.jpg`, `venkat marthala.pdf`) remain local-only and excluded via `.gitignore`.
4. **Demo Links:** PayBridge Live Demo button remains hidden (as `paybridge-xi.vercel.app` currently resolves to an unrelated site), and Retail Data Pipeline's Live Demo button is hidden while its Streamlit deployment is sleeping/inactive.

---

## 4. Non-Destructive GitHub Pages Migration Strategy (`Venkatreddy71.github.io`)

To preserve all existing files and commit history in `https://github.com/Venkatreddy71/Venkatreddy71.github.io` while deploying the new portfolio to `https://venkatreddy71.github.io/`:

1. **Develop & Verify Locally First:** All source code is built in `d:\venkat\portfolio` without touching the existing `Venkatreddy71.github.io` remote.
2. **Create a Preservation Backup Branch (after user approval):**
   ```bash
   git clone https://github.com/Venkatreddy71/Venkatreddy71.github.io.git
   cd Venkatreddy71.github.io
   git checkout -b archive/legacy-2026-coursework
   git push -u origin archive/legacy-2026-coursework
   ```
   Optionally tag the commit (`git tag v0-legacy-site && git push origin v0-legacy-site`) so every historical file (`node-app`, `Nodejs-modules`, `html-css-js`, `index.html`) remains intact and browsable on GitHub.
3. **Non-Destructive Replacement on `main`:**
   - Replace root working tree on `main` (without `push --force` or rewriting history!) with the new Vite + TypeScript portfolio source, `.github/workflows/deploy.yml`, `public/`, and `README.md`.
   - Commit cleanly on top of existing history (`git add -A && git commit -m "feat: deploy engineered developer portfolio"`).
4. **Enable GitHub Actions Pages Source:**
   - In GitHub Repository **Settings -> Pages -> Build and deployment -> Source**, select **GitHub Actions** (replacing legacy branch deployment).
   - The included `.github/workflows/deploy.yml` runs `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run build` (`dist/`), and deploys via `actions/upload-pages-artifact` + `actions/deploy-pages`.
