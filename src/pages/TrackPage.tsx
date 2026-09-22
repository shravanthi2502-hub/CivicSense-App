import { useState, useMemo } from "react";
import { useI18n } from "@/i18n/I18nContext";
import { StatusBadge } from "@/components/StatusBadge";
import { supabase } from "@/lib/supabase";
import {
  daysBetween,
  formatDate,
  formatDateTamil,
  relativeDate,
  computeAutoStatus,
  findLinkedComplaints,
  generateEscalationLetter,
} from "@/lib/complaint-utils";
import type { Complaint, ComplaintStatus } from "@/types";
import {
  Plus,
  FileText,
  AlertTriangle,
  Link2,
  Send,
  Loader2,
  MapPin,
  Calendar,
  Tag,
  Building2,
  ChevronDown,
  ChevronUp,
  Inbox,
} from "lucide-react";

interface TrackPageProps {
  complaints: Complaint[];
  loading: boolean;
  onNewReport: () => void;
  onRefresh: () => void;
}

type FilterKey = "all" | "pending" | "active" | "done";

export function TrackPage({ complaints, loading, onNewReport, onRefresh }: TrackPageProps) {
  const { t, lang } = useI18n();
  const [filter, setFilter] = useState<FilterKey>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [markingSent, setMarkingSent] = useState<string | null>(null);

  const processedComplaints = useMemo(() => {
    return complaints
      .map((c) => {
        const { status, needsEscalation } = computeAutoStatus(c);
        return {
          ...c,
          status,
          escalation_letter:
            needsEscalation && !c.escalation_letter
              ? generateEscalationLetter(c.department, c.area, c.category, c.note)
              : c.escalation_letter,
        } as Complaint;
      })
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
  }, [complaints]);

  const filtered = useMemo(() => {
    switch (filter) {
      case "pending":
        return processedComplaints.filter((c) =>
          ["Awaiting", "Overdue"].includes(c.status)
        );
      case "active":
        return processedComplaints.filter((c) =>
          ["Sent", "Escalated"].includes(c.status)
        );
      case "done":
        return processedComplaints.filter((c) => c.status === "Resolved");
      default:
        return processedComplaints;
    }
  }, [processedComplaints, filter]);

  const handleMarkSent = async (id: string) => {
    setMarkingSent(id);
    try {
      const { error } = await supabase
        .from("complaints")
        .update({ status: "Sent", updated_at: new Date().toISOString() })
        .eq("id", id);

      if (error) throw error;
      onRefresh();
    } catch {
      // ignore for demo
    } finally {
      setMarkingSent(null);
    }
  };

  const fmtDate = (d: string) =>
    lang === "ta" ? formatDateTamil(d) : formatDate(d);

  const filters: { key: FilterKey; label: string }[] = [
    { key: "all", label: t.filterAll },
    { key: "pending", label: t.filterPending },
    { key: "active", label: t.filterActive },
    { key: "done", label: t.filterDone },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="flex items-start justify-between gap-4 mb-6 animate-fade-in">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#1F2A44] mb-1">
            {t.trackTitle}
          </h2>
          <p className="text-sm text-[#1F2A44]/55">{t.trackSubtitle}</p>
        </div>
        <button onClick={onNewReport} className="btn-primary text-sm shrink-0">
          <Plus className="w-4 h-4" />
          {t.trackNewReport}
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-1 mb-6 border-b border-[#1F2A44]/15">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors duration-200 ${
              filter === f.key
                ? "text-[#C98A2B] border-[#C98A2B]"
                : "text-[#1F2A44]/50 border-transparent hover:text-[#1F2A44]/70"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading && (
        <div className="flex justify-center py-16">
          <Loader2 className="w-6 h-6 text-[#1F2A44]/40 animate-spin" />
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="text-center py-20 animate-fade-in">
          <Inbox className="w-10 h-10 text-[#1F2A44]/20 mx-auto mb-4" />
          <p className="text-lg font-medium text-[#1F2A44]/50">{t.trackEmpty}</p>
          <p className="text-sm text-[#1F2A44]/40 mt-1">{t.trackEmptyHint}</p>
        </div>
      )}

      {!loading && filtered.length > 0 && (
        <div className="space-y-3">
          {filtered.map((complaint) => {
            const isExpanded = expandedId === complaint.id;
            const linked = findLinkedComplaints(complaint, complaints);
            const daysOpen = daysBetween(complaint.created_at);

            return (
              <div
                key={complaint.id}
                className="border border-[#1F2A44]/15 bg-[#EAEDE7] animate-fade-in"
              >
                {/* Header row */}
                <button
                  onClick={() =>
                    setExpandedId(isExpanded ? null : complaint.id)
                  }
                  className="w-full text-left p-4 sm:p-5 flex items-start gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <StatusBadge status={complaint.status} />
                      {linked.length > 0 && (
                        <span className="inline-flex items-center gap-1 text-xs text-[#1F2A44]/50">
                          <Link2 className="w-3 h-3" />
                          {linked.length}{" "}
                          {linked.length === 1
                            ? t.linkedSingular
                            : t.linkedDuplicates}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-semibold text-[#1F2A44] mb-1">
                      {complaint.category}
                    </h3>
                    <div className="flex items-center gap-4 text-xs text-[#1F2A44]/55 flex-wrap">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {complaint.area}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {fmtDate(complaint.date_observed)}
                      </span>
                      <span>{relativeDate(complaint.created_at, lang)}</span>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-[#1F2A44]/40 shrink-0 mt-1" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#1F2A44]/40 shrink-0 mt-1" />
                  )}
                </button>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="px-4 sm:px-5 pb-5 space-y-4 animate-fade-in">
                    <div className="ledger-divider" />

                    {/* Details grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <p className="text-xs font-medium text-[#1F2A44]/50 mb-1 flex items-center gap-1.5">
                          <Tag className="w-3.5 h-3.5" />
                          {t.category}
                        </p>
                        <p className="text-sm text-[#1F2A44]">
                          {complaint.category}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#1F2A44]/50 mb-1 flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5" />
                          {t.department}
                        </p>
                        <p className="text-sm text-[#1F2A44]">
                          {complaint.department}
                        </p>
                      </div>
                      {complaint.street_landmark && (
                        <div>
                          <p className="text-xs font-medium text-[#1F2A44]/50 mb-1">
                            {t.streetLabel}
                          </p>
                          <p className="text-sm text-[#1F2A44]">
                            {complaint.street_landmark}
                          </p>
                        </div>
                      )}
                      <div>
                        <p className="text-xs font-medium text-[#1F2A44]/50 mb-1">
                          {t.adminDaysOpen}
                        </p>
                        <p className="text-sm text-[#1F2A44]">{daysOpen}</p>
                      </div>
                    </div>

                    {/* Note */}
                    {complaint.note && (
                      <div>
                        <p className="text-xs font-medium text-[#1F2A44]/50 mb-1">
                          {t.noteLabel}
                        </p>
                        <p className="text-sm text-[#1F2A44]/80 leading-relaxed">
                          {complaint.note}
                        </p>
                      </div>
                    )}

                    {/* Photo */}
                    {complaint.photo_url && (
                      <div>
                        <img
                          src={complaint.photo_url}
                          alt="Complaint"
                          className="w-full max-h-64 object-cover border border-[#1F2A44]/15"
                        />
                      </div>
                    )}

                    {/* Draft letter */}
                    {complaint.draft_letter && (
                      <div>
                        <div className="flex items-center gap-1.5 mb-2">
                          <FileText className="w-3.5 h-3.5 text-[#1F2A44]/50" />
                          <p className="text-xs font-medium text-[#1F2A44]/50">
                            {complaint.report_type === "delayed_service"
                              ? t.rtiApplication
                              : t.draftLetter}
                          </p>
                        </div>
                        <div className="bg-white/40 border border-[#1F2A44]/15 p-3 text-sm text-[#1F2A44]/80 leading-relaxed whitespace-pre-wrap">
                          {complaint.draft_letter}
                        </div>
                      </div>
                    )}

                    {/* Escalation letter */}
                    {complaint.escalation_letter && (
                      <div>
                        <div className="flex items-center gap-1.5 mb-2">
                          <AlertTriangle className="w-3.5 h-3.5 text-[#B23A2E]" />
                          <p className="text-xs font-medium text-[#B23A2E]">
                            {t.viewEscalation}
                          </p>
                        </div>
                        <div className="bg-[#B23A2E]/5 border border-[#B23A2E]/25 p-3 text-sm text-[#1F2A44]/80 leading-relaxed whitespace-pre-wrap">
                          {complaint.escalation_letter}
                        </div>
                      </div>
                    )}

                    {/* Linked complaints */}
                    {linked.length > 0 && (
                      <div>
                        <div className="flex items-center gap-1.5 mb-2">
                          <Link2 className="w-3.5 h-3.5 text-[#1F2A44]/50" />
                          <p className="text-xs font-medium text-[#1F2A44]/50">
                            {t.linkedDuplicates}
                          </p>
                        </div>
                        <div className="space-y-1">
                          {linked.map((lc) => (
                            <div
                              key={lc.id}
                              className="text-xs text-[#1F2A44]/60 flex items-center gap-2"
                            >
                              <Link2 className="w-3 h-3" />
                              {lc.category} — {lc.area} —{" "}
                              {relativeDate(lc.created_at, lang)}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Action */}
                    {complaint.status === "Awaiting" && (
                      <div className="pt-2">
                        <button
                          onClick={() => handleMarkSent(complaint.id)}
                          disabled={markingSent === complaint.id}
                          className="btn-secondary text-sm"
                        >
                          {markingSent === complaint.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Send className="w-4 h-4" />
                          )}
                          {t.markAsSent}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
