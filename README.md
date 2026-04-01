# NeuroSOC L2 Analyst Dashboard

A sophisticated AI-driven SOC (Security Operations Center) platform dashboard built with React, TypeScript, Three.js, and Tailwind CSS. Features a "LockHive" deep tech aesthetic with neon accents, 3D attack graph visualization, SHAP explainability panels, and RLHF (Reinforcement Learning from Human Feedback) capabilities.

## Features

### Core Components

- **3D Attack Graph**: Interactive 3D force-directed graph using `react-force-graph-3d` with UnrealBloomPass post-processing for neon glow effects on compromised nodes
- **SHAP Explainability Panel**: Real-time feature importance visualization with SHAP-based AI decision justifications
- **Campaign Timeline**: Interactive timeline with MITRE ATT&CK TTP tags and collapsible event details
- **RLHF Actions**: Acknowledge/Dismiss flow with animated model retraining feedback (GSAP-powered)
- **Alert Volume Chart**: Time-series visualization using Recharts with gradient fills
- **Security Alert Table**: Dense, sortable data table using TanStack Table v8
- **Stats Dashboard**: Real-time metrics cards with hover animations

### Design System (LockHive Aesthetic)

- **Colors**:
  - Base: `#0A0D12` (Deep space black)
  - Accent: `#A0C631` (Neon lime)
  - Secondary: `#00D4FF` (Electric cyan)
  - Alerts: `#FF3B30` (Critical), `#FF9500` (High), `#FFCC00` (Medium)

- **UI Elements**:
  - Sharp corners (4px-8px radius)
  - Subtle 1px borders with 15% opacity lime-green glows on hover
  - 3% opacity noise texture overlay
  - SVG scanline grid background

## Tech Stack

- **Framework**: React 18+ with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **3D Visualization**: `@react-three/fiber`, `@react-three/drei`, `react-force-graph-3d`
- **Post-Processing**: `three/examples/jsm/postprocessing/UnrealBloomPass`
- **Animation**: Framer Motion, GSAP
- **Charts**: Recharts
- **Tables**: TanStack Table v8
- **Icons**: Lucide React

## Project Structure

```
src/
├── components/
│   ├── charts/
│   │   ├── AlertTable.tsx       # TanStack Table for security alerts
│   │   ├── AlertVolumeChart.tsx # Time-series chart with Recharts
│   │   └── StatsCards.tsx       # Metrics dashboard
│   ├── graph/
│   │   └── AttackGraph3D.tsx    # 3D force-directed attack graph
│   ├── layout/
│   │   ├── MainLayout.tsx       # App shell with sidebar
│   │   ├── Sidebar.tsx          # Navigation sidebar
│   │   └── TopNav.tsx           # Header with search
│   └── panels/
│       ├── RLHFActions.tsx      # Feedback actions with retraining animation
│       ├── SHAPPanel.tsx        # AI explainability panel
│       └── TimelinePanel.tsx    # Campaign timeline
├── data/
│   └── mockData.ts              # 10-15 high-fidelity mock campaigns
├── types/
│   └── index.ts                 # TypeScript interfaces
├── App.tsx                      # Main application component
└── index.css                    # Global styles with LockHive design
```

## Data Model

### Campaign
```typescript
interface Campaign {
  id: string;
  name: string;
  threatActor: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'active' | 'contained' | 'dormant' | 'resolved';
  ttpTags: MITRETTP[];
  affectedAssets: number;
  compromisedNodes: number;
  riskScore: number;
}
```

### MITRE ATT&CK TTPs
The dashboard includes 8 common TTPs:
- T1078: Valid Accounts
- T1021: Remote Services
- T1059: Command and Scripting Interpreter
- T1003: OS Credential Dumping
- T1027: Obfuscated Files or Information
- T1053: Scheduled Task/Job
- T1041: Exfiltration Over C2 Channel
- T1567: Exfiltration Over Web Service

### Security Alert
```typescript
interface SecurityAlert {
  id: string;
  timestamp: Date;
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  source: string;
  destination: string;
  mitreTTPs: string[];
  aiConfidence: number;
}
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-org/neurosoc-dashboard.git
cd neurosoc-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

## Usage

### 3D Attack Graph
- **Click nodes** to focus the camera and see details
- **Hover nodes** for quick info tooltips
- **Drag** to rotate the view
- **Scroll** to zoom
- Compromised nodes glow red with bloom effects

### SHAP Explainability
- View real-time AI decision justifications
- See top risk contributors with animated bars
- Check model version and update metrics

### RLHF Actions
1. Select an alert from the table
2. Click "Acknowledge" for valid alerts or "Dismiss" for false positives
3. Watch the model retraining animation
4. See updated precision/recall metrics

### Campaign Timeline
- Expand events to see MITRE TTP details
- Filter by event type (All, Alerts, TTPs, Actions)
- Track campaign progression chronologically

## Design Decisions

### Why UnrealBloomPass?
The bloom effect on compromised nodes creates immediate visual hierarchy, drawing analyst attention to critical assets at a glance - crucial for SOC workflows.

### Why TanStack Table over standard HTML tables?
TanStack Table provides:
- Virtualization-ready architecture for large datasets
- Built-in sorting/filtering
- Type-safe column definitions
- Headless UI approach for custom styling

### Why GSAP for RLHF animations?
GSAP offers:
- Precise timing control for the 2-second retraining animation
- Hardware-accelerated transforms
- Progress callbacks for real-time percentage updates
- Smooth easing curves (`power2.inOut`)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Requires WebGL support for 3D graph visualization.

## Performance Considerations

- 3D graph uses `d3VelocityDecay` and `d3AlphaDecay` for stable physics
- Charts use `ResponsiveContainer` for fluid resizing
- Framer Motion animations respect `prefers-reduced-motion`
- Noise texture is SVG-based for GPU acceleration

## License

MIT License - See LICENSE file for details.

## Acknowledgments

- MITRE ATT&CK® is a registered trademark of The MITRE Corporation
- Three.js and React Three Fiber community
- Tailwind CSS team for the excellent utility-first framework
