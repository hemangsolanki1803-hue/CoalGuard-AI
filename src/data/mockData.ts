export type ComplianceStatus = 'Compliant' | 'At Risk' | 'Non-Compliant' | 'Safe' | 'Warning' | 'Resolved';

export interface MineData {
  id: string;
  name: string;
  subsidiary: string;
  complianceScore: number;
  status: ComplianceStatus;
  activeViolations: number;
  lastInspection: string;
  aiRiskTrend: 'up' | 'down' | 'stable';
  lat: number;
  lng: number;
}

export const mines: MineData[] = [
  { id: 'M-101', name: 'Rajmahal OCP', subsidiary: 'ECL', complianceScore: 71, status: 'Non-Compliant', activeViolations: 4, lastInspection: '2 Days Ago', aiRiskTrend: 'up', lat: 25.02, lng: 87.35 },
  { id: 'M-102', name: 'Jharia Colliery', subsidiary: 'BCCL', complianceScore: 82, status: 'At Risk', activeViolations: 2, lastInspection: '1 Week Ago', aiRiskTrend: 'up', lat: 23.78, lng: 86.21 },
  { id: 'M-103', name: 'Gevra Project', subsidiary: 'SECL', complianceScore: 96, status: 'Compliant', activeViolations: 0, lastInspection: 'Yesterday', aiRiskTrend: 'down', lat: 22.33, lng: 82.59 },
  { id: 'M-104', name: 'Dipka OCP', subsidiary: 'SECL', complianceScore: 88, status: 'Compliant', activeViolations: 1, lastInspection: '2 Weeks Ago', aiRiskTrend: 'down', lat: 22.31, lng: 82.55 },
  { id: 'M-105', name: 'Kusmunda OCP', subsidiary: 'SECL', complianceScore: 91, status: 'Compliant', activeViolations: 1, lastInspection: '3 Days Ago', aiRiskTrend: 'stable', lat: 22.35, lng: 82.66 },
];

export const recentAlerts = [
  { id: 'AL-1042', type: 'AI Prediction', subsidiary: 'ECL', mine: 'Rajmahal OCP', issue: 'High probability of slope instability in sector 4B.', date: 'Today, 08:30 AM', severity: 'Critical' },
  { id: 'AL-1041', type: 'Statutory', subsidiary: 'BCCL', mine: 'Jharia Colliery', issue: 'Form IV (Attendance) not synced for 48 hours.', date: 'Yesterday, 18:45 PM', severity: 'Warning' },
];

export const auditLogs = [
  { id: 'TX-892', action: 'Form IV (Safety) Signed', user: 'Inspector Sharma', hash: '0x8f4b2a9e71c...2b1a', time: '2m ago' },
  { id: 'TX-891', action: 'Violation Fine Paid', user: 'ECL Admin', hash: '0x3c2d4f8a91b...9f42', time: '14m ago' },
  { id: 'TX-890', action: 'Drone Survey Data', user: 'Automated UAV-04', hash: '0x1a7c3e5d89f...d39e', time: '1h ago' },
  { id: 'TX-889', action: 'Env. Clearance Renewed', user: 'SECL Auth', hash: '0x5b8e2a1d4c7...1a2b', time: '3h ago' },
  { id: 'TX-888', action: 'Sensor Data Sync', user: 'IoT Gateway 4', hash: '0x9f1a2b3c4d5...e6f7', time: '5h ago' },
];

export const complianceForms = [
  { id: 'F-001', form: 'Form IV (Attendance)', mine: 'Rajmahal OCP', deadline: 'Daily', status: 'Pending', assignedTo: 'Site Manager' },
  { id: 'F-002', form: 'Env. Clearance (Rule 12)', mine: 'Block II Project', deadline: 'Oct 1, 2026', status: 'Submitted', assignedTo: 'Env. Officer' },
  { id: 'F-003', form: 'Safety Audit (Q3)', mine: 'Gevra OCP', deadline: 'Sep 30, 2026', status: 'Verified', assignedTo: 'Inspector DGMS' },
  { id: 'F-004', form: 'Blasting Schedule', mine: 'Sasti OCP', deadline: 'Weekly', status: 'Approved', assignedTo: 'Mining Eng.' },
];

export const aiRiskPredictions = [
  { id: 'PRED-01', mine: 'Rajmahal OCP', subsidiary: 'ECL', riskType: 'Slope Failure', probability: 89, timeframe: 'Next 48h', factors: ['Heavy Rainfall (80mm)', 'Radar detected 2cm shift'] },
  { id: 'PRED-02', mine: 'Gevra OCP', subsidiary: 'SECL', riskType: 'Dust PM10 Violation', probability: 75, timeframe: 'Next 5 Days', factors: ['Dry weather forecast', 'Water sprinklers inactive'] },
  { id: 'PRED-03', mine: 'Block II Project', subsidiary: 'BCCL', riskType: 'Production Shortfall', probability: 62, timeframe: 'This Month', factors: ['Equipment downtime (+15%)', 'Labor shortage'] },
];

export const workforceData = [
  { id: 'W-ECL-01', mine: 'Rajmahal OCP', shift: 'Morning', activeMiners: 450, rfidActive: 448, sosAlerts: 0, contractors: 12 },
  { id: 'W-BCCL-01', mine: 'Block II Project', shift: 'Morning', activeMiners: 120, rfidActive: 120, sosAlerts: 1, contractors: 4 },
  { id: 'W-SECL-01', mine: 'Gevra OCP', shift: 'Morning', activeMiners: 850, rfidActive: 845, sosAlerts: 0, contractors: 25 },
];

export const grievanceReports = [
  { id: 'GRV-2309', type: 'Safety Issue', mine: 'Block II Project', description: 'Ventilation fan #4 making unusual noise for 2 days.', status: 'Investigating', date: 'Today, 08:30 AM', anonymous: true },
  { id: 'GRV-2308', type: 'Contractor Payment', mine: 'Rajmahal OCP', description: 'Overtime wages not paid for last month.', status: 'Open', date: 'Yesterday', anonymous: false },
  { id: 'GRV-2307', type: 'Equipment Defect', mine: 'Gevra OCP', description: 'Brakes on Dumper T-42 need immediate replacement.', status: 'Resolved', date: 'Oct 12', anonymous: true },
];

export const inspectionsList = [
  { id: 'INSP-401', mine: 'Rajmahal OCP', date: '2023-10-15', inspector: 'A. Kumar', type: 'Routine Safety', score: 78, status: 'Pending Review', flagged: 2 },
  { id: 'INSP-400', mine: 'Block II Project', date: '2023-10-10', inspector: 'S. Das', type: 'Ventilation Audit', score: 65, status: 'Action Required', flagged: 5 },
  { id: 'INSP-399', mine: 'Kusmunda OCP', date: '2023-10-05', inspector: 'M. Patel', type: 'Environmental', score: 92, status: 'Closed', flagged: 0 },
];
