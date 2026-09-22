import { useState } from "react";
import { useI18n } from "@/i18n/I18nContext";
import { PhotoInput } from "@/components/PhotoInput";
import { Pipeline } from "@/components/Pipeline";
import { supabase } from "@/lib/supabase";
import { COIMBATORE_AREAS, type ReportType, type ClassifyResult, type Language } from "@/types";
import { AREA_COORDS, nearestArea } from "@/lib/area-coords";
import {
  MapPin,
  Loader2,
  FileText,
  ArrowRight,
  Check,
  AlertCircle,
  Building2,
  Sparkles,
} from "lucide-react";

interface ReportPageProps {
  onSaved: () => void;
}

type Phase = "form" | "classifying" | "result";

export function ReportPage({ onSaved }: ReportPageProps) {
  const { t, lang } = useI18n();
  const [phase, setPhase] = useState<Phase>("form");
  const [reportType, setReportType] = useState<ReportType>("civic");
  const [photo, setPhoto] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [area, setArea] = useState("");
  const [streetLandmark, setStreetLandmark] = useState("");
  const [dateObserved, setDateObserved] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ClassifyResult | null>(null);
  const [draft, setDraft] = useState("");
  const [saving, setSaving] = useState(false);

  const handleGetLocation = () => {
    setLocating(true);
    setLocationError(false);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setLatitude(lat);
        setLongitude(lng);
        const detected = nearestArea(lat, lng);
        if (detected) {
          setArea(detected);
        }
        setLocating(false);
      },
      () => {
        setLocating(false);
        setLocationError(true);
      },
      { timeout: 8000 }
    );
  };

  const canSubmit = () => {
    if (reportType === "civic" && !photo) return false;
    if (!area) return false;
    if (!dateObserved) return false;
    return true;
  };

  const handleSubmit = async () => {
    if (!canSubmit()) return;
    setError(null);
    setPhase("classifying");

    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/classify-complaint`;
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          photo,
          note,
          reportType,
          area,
          streetLandmark,
          dateObserved,
        }),
      });

      if (!response.ok) {
        throw new Error(`Classification failed (${response.status})`);
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      const classifyResult: ClassifyResult = {
        category: data.category,
        department: data.department,
        departmentReason: data.departmentReason,
        draft: data.draft,
        language: data.language as Language,
      };

      setResult(classifyResult);
      setDraft(classifyResult.draft);
      setPhase("result");
    } catch {
      setError(t.errorClassify);
      setPhase("form");
    }
  };

  const handleSave = async () => {
    if (!result) return;
    setSaving(true);
    setError(null);

    try {
      const { error: insertError } = await supabase.from("complaints").insert({
        report_type: reportType,
        category: result.category,
        department: result.department,
        department_reason: result.departmentReason,
        area,
        street_landmark: streetLandmark,
        latitude,
        longitude,
        date_observed: dateObserved,
        note,
        photo_url: photo,
        draft_letter: draft,
        letter_language: result.language,
        status: "Awaiting",
      });

      if (insertError) {
        throw new Error(insertError.message);
      }

      onSaved();
    } catch {
      setError(t.errorSave);
      setSaving(false);
    }
  };

  const handleReset = () => {
    setPhase("form");
    setResult(null);
    setDraft("");
    setPhoto(null);
    setNote("");
    setArea("");
    setStreetLandmark("");
    setDateObserved(new Date().toISOString().split("T")[0]);
    setLatitude(null);
    setLongitude(null);
    setError(null);
  };

  const isRTI = reportType === "delayed_service";

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="mb-8 animate-fade-in">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#1F2A44] mb-1">
          {t.reportTitle}
        </h2>
        <p className="text-sm text-[#1F2A44]/55 mb-6">{t.reportSubtitle}</p>
        <Pipeline current={phase === "form" ? 0 : phase === "classifying" ? 1 : 2} />
      </div>

      {error && (
        <div className="mb-6 flex items-center gap-3 p-4 border border-[#B23A2E]/30 bg-[#B23A2E]/5 animate-fade-in">
          <AlertCircle className="w-5 h-5 text-[#B23A2E] shrink-0" />
          <span className="text-sm text-[#B23A2E]">{error}</span>
          <button
            onClick={handleSubmit}
            className="ml-auto text-sm font-medium text-[#B23A2E] underline hover:no-underline"
          >
            {t.retry}
          </button>
        </div>
      )}

      {phase === "form" && (
        <div className="space-y-8 animate-fade-in">
          {/* Report type toggle */}
          <div>
            <div className="flex gap-2">
              <button
                onClick={() => setReportType("civic")}
                className={`flex-1 px-4 py-3 text-sm font-medium border transition-all duration-200 ${
                  reportType === "civic"
                    ? "border-[#1F2A44] bg-[#1F2A44] text-white"
                    : "border-[#1F2A44]/20 text-[#1F2A44]/60 hover:border-[#1F2A44]/40"
                }`}
              >
                {t.reportTypeCivic}
              </button>
              <button
                onClick={() => setReportType("delayed_service")}
                className={`flex-1 px-4 py-3 text-sm font-medium border transition-all duration-200 ${
                  reportType === "delayed_service"
                    ? "border-[#1F2A44] bg-[#1F2A44] text-white"
                    : "border-[#1F2A44]/20 text-[#1F2A44]/60 hover:border-[#1F2A44]/40"
                }`}
              >
                {t.reportTypeDelayed}
              </button>
            </div>
            {reportType === "delayed_service" && (
              <p className="text-xs text-[#1F2A44]/50 mt-2">
                {t.reportTypeDelayedDesc}
              </p>
            )}
          </div>

          {/* Photo */}
          {reportType === "civic" && (
            <div>
              <label className="block text-sm font-semibold text-[#1F2A44] mb-3">
                {t.photoLabel}
              </label>
              <PhotoInput photo={photo} onChange={setPhoto} />
            </div>
          )}

          {/* Note */}
          <div>
            <label className="block text-sm font-semibold text-[#1F2A44] mb-1">
              {t.noteLabel}
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.notePlaceholder}
              rows={3}
              className="ledger-input resize-none"
            />
          </div>

          {/* Location */}
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-[#1F2A44]">
              {t.locationLabel}
            </label>

            <button
              onClick={handleGetLocation}
              disabled={locating}
              className="btn-secondary text-sm"
            >
              {locating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <MapPin className="w-4 h-4" />
              )}
              {locating ? t.gettingLocation : t.useLocation}
            </button>

            {locationError && (
              <p className="text-xs text-[#B23A2E]">{t.locationError}</p>
            )}

            {latitude !== null && (
              <p className="text-xs text-[#4C7A6A] flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" />
                {area ? area : `${latitude.toFixed(4)}, ${longitude?.toFixed(4)}`}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-medium text-[#1F2A44]/60 mb-1">
                  {t.areaLabel}
                </label>
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="ledger-input cursor-pointer"
                >
                  <option value="">{t.areaPlaceholder}</option>
                  {COIMBATORE_AREAS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1F2A44]/60 mb-1">
                  {t.streetLabel}
                </label>
                <input
                  type="text"
                  value={streetLandmark}
                  onChange={(e) => setStreetLandmark(e.target.value)}
                  placeholder={t.streetPlaceholder}
                  className="ledger-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#1F2A44]/60 mb-1">
                {t.dateLabel}
              </label>
              <input
                type="date"
                value={dateObserved}
                max={new Date().toISOString().split("T")[0]}
                onChange={(e) => setDateObserved(e.target.value)}
                className="ledger-input cursor-pointer max-w-xs"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              onClick={handleSubmit}
              disabled={!canSubmit()}
              className="btn-primary w-full sm:w-auto"
            >
              {t.submitReport}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {phase === "classifying" && (
        <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
          <div className="relative mb-6">
            <div className="w-16 h-16 border-2 border-[#C98A2B]/20 border-t-[#C98A2B] rounded-full animate-spin" />
            <Sparkles className="w-6 h-6 text-[#C98A2B] absolute inset-0 m-auto" />
          </div>
          <p className="text-lg font-medium text-[#1F2A44] animate-pulse-subtle">
            {t.classifying}
          </p>
          <p className="text-sm text-[#1F2A44]/50 mt-2">
            {reportType === "delayed_service" ? t.rtiApplication : t.draftLetter}
          </p>
        </div>
      )}

      {phase === "result" && result && (
        <div className="space-y-8 animate-fade-in">
          {/* Classification result */}
          <div className="border border-[#1F2A44]/15 p-5 sm:p-6">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-10 h-10 flex items-center justify-center bg-[#4C7A6A]/10 shrink-0">
                <Check className="w-5 h-5 text-[#4C7A6A]" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-[#1F2A44]/50 mb-1">
                  {t.classifiedAs}
                </p>
                <p className="text-lg font-semibold text-[#1F2A44]">
                  {result.category}
                </p>
              </div>
            </div>

            <div className="ledger-divider mb-5" />

            <div className="space-y-4">
              <div>
                <p className="text-xs font-medium text-[#1F2A44]/50 mb-1 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  {t.routedTo}
                </p>
                <p className="text-sm font-medium text-[#1F2A44]">
                  {result.department}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#1F2A44]/50 mb-1">
                  {t.routingReason}
                </p>
                <p className="text-sm text-[#1F2A44]/80 leading-relaxed">
                  {result.departmentReason}
                </p>
              </div>
            </div>
          </div>

          {/* Draft letter */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <FileText className="w-4 h-4 text-[#1F2A44]/50" />
              <label className="text-sm font-semibold text-[#1F2A44]">
                {isRTI ? t.rtiApplication : t.draftLetter}
              </label>
            </div>
            <p className="text-xs text-[#1F2A44]/50 mb-3">{t.draftHint}</p>
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={8}
              className="w-full bg-white/50 border border-[#1F2A44]/20 px-4 py-3 text-sm text-[#1F2A44] leading-relaxed focus:border-[#C98A2B] focus:outline-none transition-colors duration-200 resize-y"
            />
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn-primary flex-1"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Check className="w-4 h-4" />
              )}
              {saving ? t.submitting : t.saveAndTrack}
            </button>
            <button onClick={handleReset} className="btn-secondary">
              {t.backToReport}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
