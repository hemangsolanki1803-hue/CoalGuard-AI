# CoalGuard AI — National Coal Governance & Mine Safety Network

**Live Demo:** [https://coalguard-ai-blue.vercel.app](https://coalguard-ai-blue.vercel.app)

Centralized e-governance command, IoT telemetry, AI hazard prediction, and statutory compliance platform designed for coal mining oversight across Coal India subsidiaries (`ECL`, `BCCL`, `CCL`, `SECL`, `WCL`, `MCL`, `NCL`) under **Coal Mines Regulations (CMR) 2017** and **Directorate General of Mines Safety (DGMS)** frameworks.

## Key Capabilities & Modules

- **Role-Based Officer Authentication Portal**:
  - Instant interactive demo sign-in across three statutory tiers: **Director General** (National overview), **Mine Manager** (Colliery operational command), and **Field Inspector** (On-site geo-fencing & inspections).
- **National Command Dashboard**:
  - Real-time KPI tracking across monitored collieries, compliance status badges, telemetry trend charts, alert feeds, and one-click ledger integrity verification.
- **GIS Mapping Hub**:
  - Interactive Leaflet geospatial view of coal mines, risk zones, geo-fenced boundaries, and regional subsidiary clusters.
- **Environment & IoT Telemetry**:
  - Continuous monitoring dashboards for underground Methane (`CH4`), Carbon Monoxide (`CO`), Particulate Matter (`PM10` / `PM2.5`), groundwater levels, and slope-stability radar feeds.
- **AI Risk & Hazard Prediction**:
  - Predictive risk scoring and early-warning alerts for geotechnical slope instability, gas accumulation, and statutory non-compliance.
- **Statutory Compliance & Inspections (`CMR 2017` / `Form IV`)**:
  - Digital compliance matrices, automated statutory filing workflows, audit trails, and field inspection logs.
- **Permissioned Blockchain Audit Ledger**:
  - Tamper-evident cryptographic hash-chain anchoring of inspection records, show-cause notices, and safety directives across DGMS nodes.
- **Action Center, Workforce & Grievance Redressal**:
  - Multi-tier escalation hub, contractor & workforce safety compliance tracking, and anonymous whistleblower / grievance reporting.
- **Multilingual Governance Copilot & Accessibility**:
  - Built-in **AI Governance Assistant**, full **English / हिन्दी (Hindi)** bilingual toggle, global search overlay, and dark/light theme switcher.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 8
- **Styling & Motion**: Tailwind CSS v4, Framer Motion, Lucide Icons
- **Data Visualization & GIS**: Recharts, Leaflet / React-Leaflet, Cobe 3D Globe

## Running Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
