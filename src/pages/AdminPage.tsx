import { useMemo } from "react";
import { useI18n } from "@/i18n/I18nContext";
import { StatusBadge } from "@/components/StatusBadge";
import {
  daysBetween,
  computeAutoStatus,
  findLinkedComplaints,
  computePriorityScore,
  formatDate,
} from "@/lib/complaint-utils";
import type { Complaint } from "@/types";
import {
  ArrowLeft,
  TrendingUp,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Layers,
  Link2,
  MapPin,
  Tag,
} from "lucide-react";

interface AdminPageProps {
  complaints: Complaint[];
  onBack: () => void;
}

export function AdminPage({ complaints, onBack }: AdminPageProps) {
  const { t, lang } = useI18n();

  const processed = useMemo(() => {
    return complaints.map((c) => {
      const { status } = computeAutoStatus(c);
      return { ...c, status };
    });
  }, [complaints]);

  const stats = useMemo(() => {
    const total = processed.length;
    const overdue = processed.filter((c) => c.status === "Overdue").length;
    const escalated = processed.filter((c) => c.status === "Escalated").length;
    const resolved = processed.filter((c) => c.status === "Resolved").length;

    const openComplaints = processed.filter(
      (c) => c.status !== "Resolved" && c.status !== "Sent"
    );
    const avgDays = openComplaints.length > 0
      ? Math.round(
          openComplaints.reduce(
            (sum, c) => sum + daysBetween(c.created_at),
            0
          ) / openComplaints.length
        )
      : 0;

    return { total, overdue, escalated, resolved, avgDays };
  }, [processed]);

  const areaDensity = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of processed) {
      counts[c.area] = (counts[c.area] || 0) + 1;
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
  }, [processed]);

  const maxAreaCount = areaDensity.length > 0 ? areaDensity[0][1] : 1;

  const priorityRanked = useMemo(() => {
    return processed
      .filter((c) => c.status !== "Resolved")
      .map((c) => ({
        ...c,
        priorityScore: computePriorityScore(c, processed),
        linkedCount: findLinkedComplaints(c, processed).length,
        daysOpen: daysBetween(c.created_at),
      }))
      .sort((a, b) => b.priorityScore - a.priorityScore)
      .slice(0, 10);
  }, [processed]);

  const maxPriority = priorityRanked.length > 0 ? priorityRanked[0].priorityScore : 1;

  const statCards = [
    {
      label: t.adminTotalComplaints,
      value: stats.total,
      icon: Layers,
      color: "#1F2A44",
    },
    {
      label: t.adminAvgDaysOpen,
      value: stats.avgDays,
      icon: Clock,
      color: "#C98A2B",
    },
    {
      label: t.adminOverdueCount,
      value: stats.overdue,
      icon: AlertTriangle,
      color: "#B23A2E",
    },
    {
      label: t.adminEscalatedCount,
      value: stats.escalated,
      icon: TrendingUp,
      color: "#B23A2E",
    },
    {
      label: t.adminResolvedCount,
      value: stats.resolved,
      icon: CheckCircle2,
      color: "#4C7A6A",
    },
  ];

  return (
    <div className="min-h-screen bg-[#EAEDE7]">
      {/* Admin header */}
      <header className="border-b border-[#1F2A44]/15 bg-[#1F2A44] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-white">
              {t.adminTitle}
            </h1>
            <p className="text-xs text-white/60 mt-0.5">{t.adminSubtitle}</p>
          </div>
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white/80 hover:text-white border border-white/20 hover:border-white/40 transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.adminBack}
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* Stat cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 animate-fade-in">
          {statCards.map((stat) => (
            <div
              key={stat.label}
              className="border border-[#1F2A44]/15 p-4 sm:p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
                <span className="text-xs font-medium text-[#1F2A44]/55 leading-tight">
                  {stat.label}
                </span>
              </div>
              <p
                className="text-2xl sm:text-3xl font-semibold"
                style={{ color: stat.color, fontFamily: "Fraunces, serif" }}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Area density */}
          <div className="animate-fade-in">
            <h2 className="text-lg font-semibold text-[#1F2A44] mb-4">
              {t.adminDensityByArea}
            </h2>
            <div className="space-y-3">
              {areaDensity.map(([areaName, count]) => (
                <div key={areaName} className="flex items-center gap-3">
                  <div className="w-28 sm:w-32 text-sm text-[#1F2A44] truncate shrink-0">
                    {areaName}
                  </div>
                  <div className="flex-1 h-6 bg-[#1F2A44]/5 border border-[#1F2A44]/10 relative">
                    <div
                      className="h-full bg-[#C98A2B]/70 transition-all duration-500"
                      style={{
                        width: `${(count / maxAreaCount) * 100}%`,
                      }}
                    />
                  </div>
                  <div className="w-8 text-sm font-semibold text-[#1F2A44] text-right shrink-0">
                    {count}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Priority ranking */}
          <div className="animate-fade-in">
            <h2 className="text-lg font-semibold text-[#1F2A44] mb-4">
              {t.adminPriorityRanking}
            </h2>
            <div className="space-y-2">
              {priorityRanked.map((c, idx) => (
                <div
                  key={c.id}
                  className="flex items-center gap-3 p-3 border border-[#1F2A44]/12"
                >
                  <div className="w-7 h-7 flex items-center justify-center bg-[#1F2A44] text-white text-xs font-semibold shrink-0">
                    {idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium text-[#1F2A44] truncate">
                        {c.category}
                      </span>
                      <StatusBadge status={c.status} />
                    </div>
                    <div className="flex items-center gap-3 text-xs text-[#1F2A44]/50 mt-1 flex-wrap">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {c.area}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {c.daysOpen}d
                      </span>
                      {c.linkedCount > 0 && (
                        <span className="flex items-center gap-1">
                          <Link2 className="w-3 h-3" />
                          {c.linkedCount}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="text-sm font-semibold text-[#C98A2B]">
                      {c.priorityScore.toFixed(1)}
                    </div>
                    <div className="w-16 h-1.5 bg-[#1F2A44]/10 mt-1">
                      <div
                        className="h-full bg-[#C98A2B] transition-all duration-500"
                        style={{
                          width: `${(c.priorityScore / maxPriority) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All complaints table */}
        <div className="animate-fade-in">
          <h2 className="text-lg font-semibold text-[#1F2A44] mb-4">
            {t.adminComplaintsList}
          </h2>
          <div className="overflow-x-auto border border-[#1F2A44]/15">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#1F2A44]/5 border-b border-[#1F2A44]/15 text-left">
                  <th className="px-3 py-2.5 font-medium text-[#1F2A44]/60">
                    <Tag className="w-3.5 h-3.5 inline" />
                  </th>
                  <th className="px-3 py-2.5 font-medium text-[#1F2A44]/60">
                    {t.areaLabel_colon}
                  </th>
                  <th className="px-3 py-2.5 font-medium text-[#1F2A44]/60 hidden sm:table-cell">
                    {t.department}
                  </th>
                  <th className="px-3 py-2.5 font-medium text-[#1F2A44]/60">
                    {t.adminDaysOpen}
                  </th>
                  <th className="px-3 py-2.5 font-medium text-[#1F2A44]/60">
                    {lang === "ta" ? "இணைக்கப்பட்டது" : t.adminLinkedCount}
                  </th>
                  <th className="px-3 py-2.5 font-medium text-[#1F2A44]/60">
                    {t.dateObserved}
                  </th>
                  <th className="px-3 py-2.5 font-medium text-[#1F2A44]/60">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {processed.map((c) => {
                  const linked = findLinkedComplaints(c, processed);
                  return (
                    <tr
                      key={c.id}
                      className="border-b border-[#1F2A44]/8 hover:bg-[#1F2A44]/3 transition-colors"
                    >
                      <td className="px-3 py-2.5 text-[#1F2A44]">
                        {c.category}
                      </td>
                      <td className="px-3 py-2.5 text-[#1F2A44]/70">
                        {c.area}
                      </td>
                      <td className="px-3 py-2.5 text-[#1F2A44]/60 text-xs hidden sm:table-cell">
                        {c.department}
                      </td>
                      <td className="px-3 py-2.5 text-[#1F2A44]/70">
                        {daysBetween(c.created_at)}
                      </td>
                      <td className="px-3 py-2.5 text-[#1F2A44]/70">
                        {linked.length > 0 ? (
                          <span className="flex items-center gap-1">
                            <Link2 className="w-3 h-3 text-[#C98A2B]" />
                            {linked.length}
                          </span>
                        ) : (
                          t.adminNoLinked
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-[#1F2A44]/60 text-xs">
                        {formatDate(c.date_observed)}
                      </td>
                      <td className="px-3 py-2.5">
                        <StatusBadge status={c.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
