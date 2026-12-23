"use client";

import { useState, useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export default function CookiePreferencesPage() {
  const [analytics, setAnalytics] = useState(false);
  const [functional, setFunctional] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("agileinvent_cookie_prefs");
      if (raw) {
        const parsed = JSON.parse(raw);
        setAnalytics(Boolean(parsed.analytics));
        setFunctional(Boolean(parsed.functional));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSave = () => {
    try {
      localStorage.setItem(
        "agileinvent_cookie_prefs",
        JSON.stringify({ essential: true, analytics, functional, updatedAt: new Date().toISOString() })
      );
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Cookie Preferences" }]} />

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F7F9FC] mb-3">
          Cookie Preferences
        </h1>
        <p className="text-sm sm:text-base text-[#9BA6B8] mb-8">
          Manage your browser-level consent preferences for Agile Invent.
        </p>

        <div className="space-y-4">
          <div className="surface-card rounded-2xl p-6 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-[#F7F9FC]">Essential Cookies</h2>
              <p className="text-xs text-[#9BA6B8] mt-1">
                Required for core site navigation, form security, and preferences storage.
              </p>
            </div>
            <span className="text-xs font-mono text-[#22D3EE] shrink-0">Always Active</span>
          </div>

          <label className="surface-card rounded-2xl p-6 flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <h2 className="text-base font-bold text-[#F7F9FC]">Functional Preferences</h2>
              <p className="text-xs text-[#9BA6B8] mt-1">
                Remembers interface state such as filters and display preferences.
              </p>
            </div>
            <input
              type="checkbox"
              checked={functional}
              onChange={(e) => setFunctional(e.target.checked)}
              className="w-5 h-5 accent-[#3B82F6]"
            />
          </label>

          <label className="surface-card rounded-2xl p-6 flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <h2 className="text-base font-bold text-[#F7F9FC]">Analytics Cookies</h2>
              <p className="text-xs text-[#9BA6B8] mt-1">
                Helps understand aggregate page performance when analytics are enabled.
              </p>
            </div>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="w-5 h-5 accent-[#3B82F6]"
            />
          </label>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <button
            type="button"
            onClick={handleSave}
            className="px-6 py-3 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white transition-colors"
          >
            Save Preferences
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-sm text-[#22D3EE]">
              <CheckCircle2 className="w-4 h-4" />
              Preferences saved locally.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
