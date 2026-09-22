import { useI18n } from "@/i18n/I18nContext";
import { Languages } from "lucide-react";

interface HeaderProps {
  currentPage: "report" | "track";
  onNavigate: (page: "report" | "track") => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const { t, lang, toggleLang } = useI18n();

  return (
    <header className="border-b border-[#1F2A44]/15 bg-[#EAEDE7] sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 flex items-center justify-center bg-[#1F2A44] text-[#C98A2B] shrink-0">
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6M9 11h.01M15 11h.01" strokeLinecap="square" strokeLinejoin="miter" />
            </svg>
          </div>
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-semibold text-[#1F2A44] truncate leading-tight">
              {t.appName}
            </h1>
            <p className="text-xs text-[#1F2A44]/55 truncate leading-tight hidden sm:block">
              {t.appTagline}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <nav className="flex items-center">
            <button
              onClick={() => onNavigate("report")}
              className={`px-3 sm:px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                currentPage === "report"
                  ? "text-[#C98A2B] border-b-2 border-[#C98A2B]"
                  : "text-[#1F2A44]/60 hover:text-[#1F2A44] border-b-2 border-transparent"
              }`}
            >
              {t.navReport}
            </button>
            <button
              onClick={() => onNavigate("track")}
              className={`px-3 sm:px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                currentPage === "track"
                  ? "text-[#C98A2B] border-b-2 border-[#C98A2B]"
                  : "text-[#1F2A44]/60 hover:text-[#1F2A44] border-b-2 border-transparent"
              }`}
            >
              {t.navTrack}
            </button>
          </nav>
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#1F2A44]/70 hover:text-[#1F2A44] border border-[#1F2A44]/20 hover:border-[#1F2A44]/40 transition-all duration-200 ml-2"
            aria-label="Toggle language"
          >
            <Languages className="w-4 h-4" />
            {lang === "en" ? "தமிழ்" : "EN"}
          </button>
        </div>
      </div>
    </header>
  );
}
