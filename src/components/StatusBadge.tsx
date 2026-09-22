import type { ComplaintStatus, Language } from "@/types";
import { useI18n } from "@/i18n/I18nContext";

interface StatusBadgeProps {
  status: ComplaintStatus;
}

const STATUS_TAMIL: Record<ComplaintStatus, string> = {
  Sent: "அனுப்பப்பட்டது",
  Awaiting: "காத்திருக்கிறது",
  Overdue: "காலதாமதம்",
  Escalated: "உயர்த்தப்பட்டது",
  Resolved: "தீர்க்கப்பட்டது",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { lang } = useI18n();
  const label = lang === "ta" ? STATUS_TAMIL[status] : status;
  return (
    <span className={`status-stamp status-${status}`}>
      {label}
    </span>
  );
}
