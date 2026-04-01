// NeuroSOC Type Definitions

// MITRE ATT&CK TTP Tags
export interface MITRETTP {
  id: string;
  name: string;
  tactic: string;
  technique: string;
  description: string;
}

// Campaign/Threat Actor Data
export interface Campaign {
  id: string;
  name: string;
  threatActor: string;
  firstSeen: Date;
  lastSeen: Date;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'active' | 'contained' | 'dormant' | 'resolved';
  ttpTags: MITRETTP[];
  affectedAssets: number;
  compromisedNodes: number;
  riskScore: number;
  description: string;
}

// Graph Node Types
export interface GraphNode {
  id: string;
  type: 'asset' | 'user' | 'threat' | 'ip' | 'domain' | 'file';
  label: string;
  val?: number;
  color?: string;
  x?: number;
  y?: number;
  z?: number;
  campaignId?: string;
  compromised?: boolean;
  riskScore?: number;
}

// Graph Link Types
export interface GraphLink {
  source: string | GraphNode;
  target: string | GraphNode;
  type: 'communication' | 'auth' | 'exploit' | 'lateral' | 'c2' | 'download';
  value?: number;
  timestamp?: Date;
}

// Security Alert Types
export interface SecurityAlert {
  id: string;
  timestamp: Date;
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  source: string;
  destination: string;
  mitreTTPs: string[];
  campaignId?: string;
  status: 'open' | 'acknowledged' | 'dismissed' | 'escalated';
  assignedTo?: string;
  aiConfidence: number;
}

// SHAP Explainability
export interface SHAPFeature {
  name: string;
  value: number;
  contribution: number;
  description: string;
}

export interface SHAPExplanation {
  alertId: string;
  baseValue: number;
  finalScore: number;
  features: SHAPFeature[];
  topContributors: SHAPFeature[];
}

// Timeline Event
export interface TimelineEvent {
  id: string;
  timestamp: Date;
  type: 'detection' | 'alert' | 'ttp' | 'action' | 'milestone';
  title: string;
  description: string;
  severity?: 'critical' | 'high' | 'medium' | 'low';
  mitreTTP?: MITRETTP;
  actor?: string;
  metadata?: Record<string, unknown>;
}

// Analyst Actions (RLHF)
export interface AnalystAction {
  id: string;
  alertId: string;
  action: 'acknowledge' | 'dismiss' | 'escalate' | 'investigate';
  analystId: string;
  timestamp: Date;
  feedback?: string;
  triggerRetraining: boolean;
}

// Model Retraining Status
export interface RetrainingStatus {
  id: string;
  actionId: string;
  progress: number;
  status: 'idle' | 'running' | 'completed' | 'failed';
  startedAt?: Date;
  completedAt?: Date;
  metrics?: {
    accuracy: number;
    precision: number;
    recall: number;
  };
}

// Dashboard Stats
export interface DashboardStats {
  activeCampaigns: number;
  criticalAlerts: number;
  openAlerts: number;
  compromisedAssets: number;
  avgResponseTime: number;
  aiConfidence: number;
  alertVolume: TimeSeriesDataPoint[];
}

export interface TimeSeriesDataPoint {
  timestamp: Date;
  value: number;
  category?: string;
}

// Table Column Definition
export interface TableColumn<T> {
  key: keyof T | string;
  header: string;
  width?: number;
  sortable?: boolean;
  formatter?: (value: unknown, row: T) => React.ReactNode;
}
