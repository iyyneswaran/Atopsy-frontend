export type InvestigationStatus = "Active" | "Paused" | "Closed" | "Cold Case";
export type RiskLevel = "Low" | "Medium" | "High" | "Critical";

export interface Case {
  id: string;
  title: string;
  status: InvestigationStatus;
  riskLevel: RiskLevel;
  lastUpdated: string;
  department: string;
  assignedTo: string;
}

export interface Insight {
  id: string;
  type: "alert" | "summary" | "anomaly";
  title: string;
  description: string;
  timestamp: string;
  severity: "low" | "medium" | "high";
}

export interface TimelineEvent {
  id: string;
  time: string;
  type: string;
  description: string;
  markerType: "evidence" | "ai" | "anomaly";
}

export interface FileUpload {
  id: string;
  name: string;
  type: string;
  size: string;
  progress: number;
  status: "uploading" | "completed" | "error";
}
