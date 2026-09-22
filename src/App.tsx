import { useState, useEffect, useCallback } from "react";
import { I18nProvider } from "@/i18n/I18nContext";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Header } from "@/components/Header";
import { ReportPage } from "@/pages/ReportPage";
import { TrackPage } from "@/pages/TrackPage";
import { AdminPage } from "@/pages/AdminPage";
import { supabase } from "@/lib/supabase";
import type { Complaint } from "@/types";

type Route = "report" | "track" | "admin";

function getInitialRoute(): Route {
  const hash = window.location.hash.replace("#/", "").replace("#", "");
  if (hash === "admin") return "admin";
  if (hash === "track") return "track";
  return "report";
}

function AppContent() {
  const [route, setRoute] = useState<Route>(getInitialRoute());
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);

  const loadComplaints = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("complaints")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setComplaints((data || []) as Complaint[]);
    } catch {
      // ignore — empty state will show
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadComplaints();
  }, [loadComplaints]);

  useEffect(() => {
    const onHashChange = () => setRoute(getInitialRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (r: Route) => {
    window.location.hash = `/${r}`;
    setRoute(r);
    window.scrollTo(0, 0);
  };

  if (route === "admin") {
    return <AdminPage complaints={complaints} onBack={() => navigate("report")} />;
  }

  return (
    <div className="min-h-screen bg-[#EAEDE7]">
      <Header
        currentPage={route}
        onNavigate={(p) => navigate(p)}
      />
      <main>
        {route === "report" && (
          <ReportPage
            onSaved={() => {
              loadComplaints();
              navigate("track");
            }}
          />
        )}
        {route === "track" && (
          <TrackPage
            complaints={complaints}
            loading={loading}
            onNewReport={() => navigate("report")}
            onRefresh={loadComplaints}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1F2A44]/10 mt-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex items-center justify-between">
          <p className="text-xs text-[#1F2A44]/40">
            CivicSense — Coimbatore
          </p>
          <a
            href="#/admin"
            onClick={(e) => {
              e.preventDefault();
              navigate("admin");
            }}
            className="text-xs text-[#1F2A44]/30 hover:text-[#1F2A44]/60 transition-colors"
          >
            Admin
          </a>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <I18nProvider>
        <AppContent />
      </I18nProvider>
    </ErrorBoundary>
  );
}
