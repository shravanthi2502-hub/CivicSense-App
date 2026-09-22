import type { Complaint } from "@/types";
import { SEVERITY_WEIGHTS } from "@/types";

export function daysBetween(dateStr: string): number {
  const date = new Date(dateStr);
  const now = new Date();
  return Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTamil(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("ta-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function relativeDate(dateStr: string, lang: "en" | "ta"): string {
  const days = daysBetween(dateStr);
  if (lang === "ta") {
    if (days === 0) return "இன்று";
    if (days === 1) return "1 நாளுக்கு முன்";
    return `${days} நாட்களுக்கு முன்`;
  }
  if (days === 0) return "today";
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}

export function computeAutoStatus(complaint: Complaint): {
  status: Complaint["status"];
  needsEscalation: boolean;
} {
  if (complaint.status === "Resolved" || complaint.status === "Sent") {
    return { status: complaint.status, needsEscalation: false };
  }

  const daysOpen = daysBetween(complaint.created_at);

  if (daysOpen > 7 && complaint.status === "Awaiting") {
    if (daysOpen > 14) {
      return { status: "Escalated", needsEscalation: true };
    }
    return { status: "Overdue", needsEscalation: false };
  }

  if (complaint.status === "Overdue" && daysOpen > 14) {
    return { status: "Escalated", needsEscalation: true };
  }

  return { status: complaint.status, needsEscalation: false };
}

export function generateEscalationLetter(
  department: string,
  area: string,
  category: string,
  note: string
): string {
  return `To the Commissioner, Coimbatore City Municipal Corporation. Despite a complaint regarding ${category} in the ${area} area being submitted to the ${department} over two weeks ago, no action has been taken to resolve the issue. ${note ? `Original complaint: "${note}". ` : ""}I request your urgent intervention to direct the concerned department to take immediate action. This escalation is made after exhausting the standard complaint channels without response.`;
}

export function findLinkedComplaints(
  complaint: Complaint,
  allComplaints: Complaint[]
): Complaint[] {
  return allComplaints.filter(
    (c) =>
      c.id !== complaint.id &&
      c.category === complaint.category &&
      c.area === complaint.area
  );
}

export function computePriorityScore(
  complaint: Complaint,
  allComplaints: Complaint[]
): number {
  const severity = SEVERITY_WEIGHTS[complaint.category] ?? 3;
  const daysOpen = Math.max(1, daysBetween(complaint.created_at));
  const linked = findLinkedComplaints(complaint, allComplaints).length;
  return severity * 2 + linked * 3 + Math.min(daysOpen, 30) * 0.5;
}
