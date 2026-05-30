import type {
  Campaign,
  MITRETTP,
  SecurityAlert,
  GraphNode,
  GraphLink,
  SHAPExplanation,
  TimelineEvent,
  DashboardStats,
  TimeSeriesDataPoint,
} from '../types';

// MITRE ATT&CK TTP Definitions
export const mitreTTPs: MITRETTP[] = [
  {
    id: 'T1078',
    name: 'Valid Accounts',
    tactic: 'Initial Access',
    technique: 'T1078',
    description: 'Adversaries may obtain and abuse credentials of existing accounts',
  },
  {
    id: 'T1021',
    name: 'Remote Services',
    tactic: 'Lateral Movement',
    technique: 'T1021',
    description: 'Adversaries may use remote services to move laterally',
  },
  {
    id: 'T1059',
    name: 'Command and Scripting Interpreter',
    tactic: 'Execution',
    technique: 'T1059',
    description: 'Adversaries may abuse command and script interpreters',
  },
  {
    id: 'T1003',
    name: 'OS Credential Dumping',
    tactic: 'Credential Access',
    technique: 'T1003',
    description: 'Adversaries may dump credentials from OS',
  },
  {
    id: 'T1027',
    name: 'Obfuscated Files or Information',
    tactic: 'Defense Evasion',
    technique: 'T1027',
    description: 'Adversaries may obfuscate files or information',
  },
  {
    id: 'T1053',
    name: 'Scheduled Task/Job',
    tactic: 'Execution',
    technique: 'T1053',
    description: 'Adversaries may abuse task scheduling functionality',
  },
  {
    id: 'T1041',
    name: 'Exfiltration Over C2 Channel',
    tactic: 'Exfiltration',
    technique: 'T1041',
    description: 'Adversaries may exfiltrate data over C2 channel',
  },
  {
    id: 'T1567',
    name: 'Exfiltration Over Web Service',
    tactic: 'Exfiltration',
    technique: 'T1567',
    description: 'Adversaries may exfiltrate data over web services',
  },
];

// Campaign Data
export const campaigns: Campaign[] = [
  {
    id: 'CAMP-2024-001',
    name: 'Midnight Blizzard',
    threatActor: 'APT29',
    firstSeen: new Date('2024-03-15T08:00:00Z'),
    lastSeen: new Date('2024-04-01T14:30:00Z'),
    severity: 'critical',
    status: 'active',
    ttpTags: [mitreTTPs[0], mitreTTPs[1], mitreTTPs[3], mitreTTPs[6]],
    affectedAssets: 47,
    compromisedNodes: 12,
    riskScore: 9.2,
    description: 'Sophisticated nation-state campaign targeting financial sector with credential-based initial access and lateral movement.',
  },
  {
    id: 'CAMP-2024-002',
    name: 'Silent Librarian',
    threatActor: 'MuddyWater',
    firstSeen: new Date('2024-03-28T12:00:00Z'),
    lastSeen: new Date('2024-04-01T09:15:00Z'),
    severity: 'high',
    status: 'active',
    ttpTags: [mitreTTPs[2], mitreTTPs[4], mitreTTPs[7]],
    affectedAssets: 23,
    compromisedNodes: 8,
    riskScore: 7.8,
    description: 'Targeting research institutions with spear-phishing and web-based exfiltration.',
  },
  {
    id: 'CAMP-2024-003',
    name: 'Copper Mountain',
    threatActor: 'Cobalt Group',
    firstSeen: new Date('2024-03-10T15:00:00Z'),
    lastSeen: new Date('2024-03-25T11:30:00Z'),
    severity: 'high',
    status: 'dormant',
    ttpTags: [mitreTTPs[0], mitreTTPs[2], mitreTTPs[5]],
    affectedAssets: 31,
    compromisedNodes: 5,
    riskScore: 6.9,
    description: 'Financially motivated campaign using scheduled tasks for persistence.',
  },
];

// Security Alerts
export const securityAlerts: SecurityAlert[] = [
  {
    id: 'ALT-2024-0001',
    timestamp: new Date('2024-04-01T16:45:00Z'),
    severity: 'critical',
    title: 'Suspicious RDP Activity from Foreign IP',
    description: 'Multiple failed RDP attempts followed by successful authentication from unusual location.',
    source: '192.168.10.45',
    destination: '10.0.1.100',
    mitreTTPs: ['T1078', 'T1021'],
    campaignId: 'CAMP-2024-001',
    status: 'open',
    assignedTo: 'analyst.sarah.j',
    aiConfidence: 0.94,
  },
  {
    id: 'ALT-2024-0002',
    timestamp: new Date('2024-04-01T15:30:00Z'),
    severity: 'critical',
    title: 'Credential Dumping Detected',
    description: 'LSASS memory access detected - potential credential harvesting activity.',
    source: 'WORKSTATION-427',
    destination: 'DOMAIN-DC-01',
    mitreTTPs: ['T1003'],
    campaignId: 'CAMP-2024-001',
    status: 'acknowledged',
    assignedTo: 'analyst.mike.c',
    aiConfidence: 0.98,
  },
  {
    id: 'ALT-2024-0003',
    timestamp: new Date('2024-04-01T14:15:00Z'),
    severity: 'high',
    title: 'PowerShell Obfuscation Detected',
    description: 'Highly obfuscated PowerShell command execution with encoded payload.',
    source: 'WORKSTATION-156',
    destination: 'EXTERNAL',
    mitreTTPs: ['T1059', 'T1027'],
    campaignId: 'CAMP-2024-002',
    status: 'open',
    assignedTo: 'analyst.sarah.j',
    aiConfidence: 0.87,
  },
  {
    id: 'ALT-2024-0004',
    timestamp: new Date('2024-04-01T13:20:00Z'),
    severity: 'high',
    title: 'Lateral Movement via PsExec',
    description: 'PsExec execution detected moving laterally between internal hosts.',
    source: 'WORKSTATION-312',
    destination: 'FILESERVER-01',
    mitreTTPs: ['T1021', 'T1059'],
    campaignId: 'CAMP-2024-001',
    status: 'escalated',
    assignedTo: 'analyst.mike.c',
    aiConfidence: 0.91,
  },
  {
    id: 'ALT-2024-0005',
    timestamp: new Date('2024-04-01T12:45:00Z'),
    severity: 'medium',
    title: 'Unusual DNS Query Pattern',
    description: 'High volume of DNS queries to newly registered domains detected.',
    source: 'WORKSTATION-089',
    destination: 'DNS-SERVER',
    mitreTTPs: ['T1071'],
    status: 'open',
    assignedTo: 'analyst.sarah.j',
    aiConfidence: 0.65,
  },
  {
    id: 'ALT-2024-0006',
    timestamp: new Date('2024-04-01T11:30:00Z'),
    severity: 'medium',
    title: 'Scheduled Task Created Remotely',
    description: 'New scheduled task created on remote host via network connection.',
    source: 'WORKSTATION-427',
    destination: 'WORKSTATION-510',
    mitreTTPs: ['T1053'],
    campaignId: 'CAMP-2024-003',
    status: 'acknowledged',
    assignedTo: 'analyst.mike.c',
    aiConfidence: 0.72,
  },
  {
    id: 'ALT-2024-0007',
    timestamp: new Date('2024-04-01T10:15:00Z'),
    severity: 'medium',
    title: 'Service Account Login After Hours',
    description: 'Service account authenticated outside of normal business hours window.',
    source: 'SVC-BACKUP',
    destination: 'FILESERVER-02',
    mitreTTPs: ['T1078'],
    status: 'open',
    assignedTo: 'analyst.sarah.j',
    aiConfidence: 0.58,
  },
  {
    id: 'ALT-2024-0008',
    timestamp: new Date('2024-04-01T09:00:00Z'),
    severity: 'low',
    title: 'Failed Login Attempt',
    description: 'Single failed login attempt from internal workstation — likely typo.',
    source: 'WORKSTATION-201',
    destination: 'DOMAIN-DC-01',
    mitreTTPs: ['T1078'],
    status: 'dismissed',
    assignedTo: 'analyst.sarah.j',
    aiConfidence: 0.15,
  },
  {
    id: 'ALT-2024-0009',
    timestamp: new Date('2024-04-01T08:30:00Z'),
    severity: 'low',
    title: 'USB Device Connected',
    description: 'New USB storage device connected to an endpoint.',
    source: 'WORKSTATION-445',
    destination: 'N/A',
    mitreTTPs: [],
    status: 'dismissed',
    assignedTo: 'analyst.mike.c',
    aiConfidence: 0.12,
  },
  {
    id: 'ALT-2024-0010',
    timestamp: new Date('2024-04-01T07:45:00Z'),
    severity: 'low',
    title: 'Software Update Downloaded',
    description: 'Routine software update package downloaded from vendor CDN.',
    source: 'WORKSTATION-089',
    destination: 'EXTERNAL-CDN',
    mitreTTPs: [],
    status: 'dismissed',
    aiConfidence: 0.08,
  },
  {
    id: 'ALT-2024-0011',
    timestamp: new Date('2024-04-01T07:00:00Z'),
    severity: 'low',
    title: 'VPN Connection from New Device',
    description: 'User connected via VPN from previously unseen device fingerprint.',
    source: 'USER-jdoe',
    destination: 'VPN-GATEWAY',
    mitreTTPs: ['T1078'],
    status: 'open',
    assignedTo: 'analyst.sarah.j',
    aiConfidence: 0.22,
  },
];

// Graph Nodes for Attack Graph
export const graphNodes: GraphNode[] = [
  // Asset nodes
  { id: 'asset-001', type: 'asset', label: 'DC-01', val: 20, color: '#00D4FF', campaignId: 'CAMP-2024-001' },
  { id: 'asset-002', type: 'asset', label: 'FILESERVER-01', val: 15, color: '#00D4FF', campaignId: 'CAMP-2024-001' },
  { id: 'asset-003', type: 'asset', label: 'EXCHANGE-01', val: 18, color: '#00D4FF', campaignId: 'CAMP-2024-001' },
  { id: 'asset-004', type: 'asset', label: 'WORKSTATION-427', val: 8, color: '#00D4FF', campaignId: 'CAMP-2024-001' },
  { id: 'asset-005', type: 'asset', label: 'WORKSTATION-156', val: 8, color: '#00D4FF', campaignId: 'CAMP-2024-002' },
  { id: 'asset-006', type: 'asset', label: 'FILESERVER-02', val: 15, color: '#00D4FF', campaignId: 'CAMP-2024-003' },

  // User nodes
  { id: 'user-001', type: 'user', label: 'svc_backup', val: 12, color: '#A0C631', campaignId: 'CAMP-2024-001' },
  { id: 'user-002', type: 'user', label: 'admin_ldap', val: 15, color: '#A0C631', campaignId: 'CAMP-2024-001' },
  { id: 'user-003', type: 'user', label: 'svc_sql', val: 10, color: '#A0C631', campaignId: 'CAMP-2024-003' },
  { id: 'user-004', type: 'user', label: 'john.doe', val: 6, color: '#A0C631', campaignId: 'CAMP-2024-002' },

  // IP nodes
  { id: 'ip-001', type: 'ip', label: '45.142.212.100', val: 10, color: '#FF8C42', campaignId: 'CAMP-2024-001' },
  { id: 'ip-002', type: 'ip', label: '185.220.101.42', val: 12, color: '#FF3B5C', compromised: true, campaignId: 'CAMP-2024-002' },
  { id: 'ip-003', type: 'ip', label: '192.168.10.45', val: 8, color: '#FF3B5C', compromised: true, campaignId: 'CAMP-2024-001' },

  // Domain nodes
  { id: 'domain-001', type: 'domain', label: 'evil-c2.com', val: 15, color: '#FF3B5C', compromised: true, campaignId: 'CAMP-2024-004' },
  { id: 'domain-002', type: 'domain', label: 'storage-backup.net', val: 10, color: '#FF8C42', campaignId: 'CAMP-2024-006' },

  // File nodes
  { id: 'file-001', type: 'file', label: 'svchost.exe', val: 6, color: '#FF8C42', campaignId: 'CAMP-2024-002' },
  { id: 'file-002', type: 'file', label: 'update.dll', val: 8, color: '#FF3B5C', compromised: true, campaignId: 'CAMP-2024-006' },

  // Threat actor nodes
  { id: 'threat-001', type: 'threat', label: 'APT29', val: 30, color: '#FF3B5C', compromised: true, campaignId: 'CAMP-2024-001' },
  { id: 'threat-002', type: 'threat', label: 'Lazarus', val: 28, color: '#FF3B5C', compromised: true, campaignId: 'CAMP-2024-004' },
  { id: 'threat-003', type: 'threat', label: 'Sandworm', val: 32, color: '#FF3B5C', compromised: true, campaignId: 'CAMP-2024-009' },
  { id: 'threat-004', type: 'threat', label: 'DEV-0237', val: 25, color: '#FF3B5C', compromised: true, campaignId: 'CAMP-2024-006' },
];

// Graph Links
export const graphLinks: GraphLink[] = [
  // APT29 campaign
  { source: 'threat-001', target: 'ip-001', type: 'c2', value: 3 },
  { source: 'ip-001', target: 'asset-004', type: 'auth', value: 2 },
  { source: 'asset-004', target: 'user-001', type: 'exploit', value: 3 },
  { source: 'user-001', target: 'asset-001', type: 'lateral', value: 4 },
  { source: 'user-001', target: 'asset-002', type: 'communication', value: 2 },
  { source: 'user-002', target: 'asset-003', type: 'communication', value: 2 },
  { source: 'asset-001', target: 'ip-002', type: 'c2', value: 3 },

  // Lazarus campaign
  { source: 'threat-002', target: 'domain-001', type: 'c2', value: 5 },
  { source: 'domain-001', target: 'ip-002', type: 'communication', value: 4 },
  { source: 'ip-002', target: 'asset-002', type: 'download', value: 3 },

  // Sandworm campaign
  { source: 'threat-003', target: 'ip-004', type: 'c2', value: 5 },
  { source: 'ip-004', target: 'asset-007', type: 'auth', value: 4 },
  { source: 'asset-007', target: 'user-002', type: 'exploit', value: 3 },

  // DEV-0237 campaign
  { source: 'threat-004', target: 'domain-002', type: 'c2', value: 4 },
  { source: 'domain-002', target: 'asset-006', type: 'download', value: 3 },
  { source: 'asset-006', target: 'file-002', type: 'exploit', value: 5 },
];

// SHAP Explanations
export const shapExplanations: SHAPExplanation[] = [
  {
    alertId: 'ALT-2024-0001',
    baseValue: 0.5,
    finalScore: 0.94,
    features: [
      { name: 'Source IP Reputation', value: 1, contribution: 0.18, description: 'IP associated with known malicious infrastructure' },
      { name: 'Time of Day Anomaly', value: 1, contribution: 0.12, description: 'Activity during non-business hours' },
      { name: 'Failed Login Velocity', value: 12, contribution: 0.08, description: '12 failed attempts in 5 minutes' },
      { name: 'Geo Location Distance', value: 8500, contribution: 0.11, description: 'Login from 8500km away from normal location' },
    ],
    topContributors: [
      { name: 'Source IP Reputation', value: 1, contribution: 0.18, description: 'IP associated with known malicious infrastructure' },
      { name: 'Geo Location Distance', value: 8500, contribution: 0.11, description: 'Login from 8500km away from normal location' },
    ],
  },
  {
    alertId: 'ALT-2024-0002',
    baseValue: 0.5,
    finalScore: 0.98,
    features: [
      { name: 'Process Memory Access', value: 1, contribution: 0.22, description: 'Direct LSASS memory access detected' },
      { name: 'Credential Dumping Tool', value: 1, contribution: 0.19, description: 'Known credential dumping tool signature' },
      { name: 'Privilege Escalation', value: 1, contribution: 0.07, description: 'SYSTEM privilege obtained' },
    ],
    topContributors: [
      { name: 'Process Memory Access', value: 1, contribution: 0.22, description: 'Direct LSASS memory access detected' },
      { name: 'Credential Dumping Tool', value: 1, contribution: 0.19, description: 'Known credential dumping tool signature' },
    ],
  },
  {
    alertId: 'ALT-2024-0007',
    baseValue: 0.5,
    finalScore: 0.96,
    features: [
      { name: 'File Extension Pattern', value: 1, contribution: 0.28, description: 'Files encrypted with known ransomware extension' },
      { name: 'Mass File Modification', value: 2847, contribution: 0.15, description: '2847 files modified in short timeframe' },
      { name: 'Shadow Copy Deletion', value: 1, contribution: 0.03, description: 'Volume Shadow Copies deleted' },
    ],
    topContributors: [
      { name: 'File Extension Pattern', value: 1, contribution: 0.28, description: 'Files encrypted with known ransomware extension' },
      { name: 'Mass File Modification', value: 2847, contribution: 0.15, description: '2847 files modified in short timeframe' },
    ],
  },
];

// Timeline Events
export const timelineEvents: TimelineEvent[] = [
  {
    id: 'evt-001',
    timestamp: new Date('2024-04-01T16:45:00Z'),
    type: 'alert',
    title: 'Suspicious RDP Activity',
    description: 'Multiple failed RDP attempts followed by successful authentication',
    severity: 'critical',
    mitreTTP: mitreTTPs[0],
  },
  {
    id: 'evt-002',
    timestamp: new Date('2024-04-01T16:30:00Z'),
    type: 'ttp',
    title: 'Valid Accounts Abuse',
    description: 'Compromised service account used for lateral movement',
    severity: 'critical',
    mitreTTP: mitreTTPs[0],
  },
  {
    id: 'evt-003',
    timestamp: new Date('2024-04-01T16:15:00Z'),
    type: 'detection',
    title: 'Geolocation Anomaly',
    description: 'Login detected from unusual location (Russia)',
    severity: 'high',
  },
];

// Generate time series data
const generateTimeSeries = (): TimeSeriesDataPoint[] => {
  const data: TimeSeriesDataPoint[] = [];
  const now = new Date();
  for (let i = 24; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    data.push({
      timestamp,
      value: Math.floor(Math.random() * 50) + 10 + (i < 5 ? 30 : 0),
      category: 'alerts',
    });
  }
  return data;
};

// Dashboard Stats
export const dashboardStats: DashboardStats = {
  activeCampaigns: 6,
  criticalAlerts: 18,
  openAlerts: 47,
  compromisedAssets: 156,
  avgResponseTime: 4.2,
  aiConfidence: 0.89,
  alertVolume: generateTimeSeries(),
};
