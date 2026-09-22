export type ComplaintStatus = "Sent" | "Awaiting" | "Overdue" | "Escalated" | "Resolved";
export type ReportType = "civic" | "delayed_service";
export type Language = "en" | "ta";

export interface Complaint {
  id: string;
  report_type: ReportType;
  category: string;
  department: string;
  department_reason: string;
  area: string;
  street_landmark: string | null;
  latitude: number | null;
  longitude: number | null;
  date_observed: string;
  note: string;
  photo_url: string | null;
  draft_letter: string | null;
  letter_language: Language;
  status: ComplaintStatus;
  escalation_letter: string | null;
  linked_complaint_ids: string[];
  created_at: string;
  updated_at: string;
}

export interface ClassifyResult {
  category: string;
  department: string;
  departmentReason: string;
  draft: string;
  language: Language;
}

export const COMPLAINT_CATEGORIES = [
  "Garbage Dumping",
  "Pothole",
  "Streetlight Issue",
  "Water Leak",
  "Drainage Blockage",
] as const;

export const COIMBATORE_AREAS = [
  "Gandhipuram",
  "RS Puram",
  "Peelamedu",
  "Singanallur",
  "Saibaba Colony",
  "Ganapathy",
  "Ukkadam",
  "Podanur",
  "Sulur",
  "Vadavalli",
  "Ramanathapuram",
  "Kuniyamuthur",
  "Race Course",
  "Town Hall",
  "Saravanampatti",
] as const;

export const DEPARTMENT_MAP: Record<string, { department: string; reason: string }> = {
  "Garbage Dumping": {
    department: "CCMC Sanitation / City Health Officer",
    reason: "Accumulated waste poses public health risks and requires sanitation wing intervention.",
  },
  "Pothole": {
    department: "CCMC Engineering (City Engineer / Roads)",
    reason: "Potholes endanger motorists and fall under the roads maintenance division.",
  },
  "Streetlight Issue": {
    department: "CCMC Electrical Department",
    reason: "Non-functional streetlights create safety hazards and fall under the electrical wing.",
  },
  "Water Leak": {
    department: "CCMC Water Supply Wing",
    reason: "Water leakage wastes resources and falls under the water supply maintenance division.",
  },
  "Drainage Blockage": {
    department: "CCMC Engineering (UGD/Drains)",
    reason: "Blocked drains cause waterlogging and health risks, handled by the UGD division.",
  },
  "Delayed Service": {
    department: "CCMC Revenue Department",
    reason: "Delayed certificate/pension services fall under the revenue and citizen services division.",
  },
};

export const SEVERITY_WEIGHTS: Record<string, number> = {
  "Garbage Dumping": 3,
  "Pothole": 4,
  "Streetlight Issue": 2,
  "Water Leak": 4,
  "Drainage Blockage": 5,
  "Delayed Service": 3,
};
