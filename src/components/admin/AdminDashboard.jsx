import { useRef, useState } from "react";
import {
  ArrowLeft,
  Briefcase,
  Download,
  FileJson,
  FolderKanban,
  Globe,
  Inbox,
  LayoutDashboard,
  MessageSquareQuote,
  Palette,
  RotateCcw,
  Sparkles,
  Upload,
  User,
} from "lucide-react";
import { defaultTheme, useContent } from "../../context/ContentContext";
import {
  AboutEditor,
  CtaAndContactEditor,
  HeroAndToolsEditor,
  InboxEditor,
  ProcessAndTestimonialsEditor,
  ProjectsEditor,
  ServicesEditor,
  SiteAndNavEditor,
  ThemeEditor,
} from "./SectionEditors";

const TABS = [
  { id: "site", label: "Site & Nav", Icon: Globe },
  { id: "hero", label: "Hero & Tools", Icon: Sparkles },
  { id: "about", label: "About & Stats", Icon: User },
  { id: "services", label: "Skills", Icon: Briefcase },
  { id: "projects", label: "Projects", Icon: FolderKanban },
  { id: "process", label: "Process & Reviews", Icon: MessageSquareQuote },
  { id: "cta", label: "CTA & Contact", Icon: LayoutDashboard },
  { id: "theme", label: "Theme Colors", Icon: Palette },
  { id: "inbox", label: "Inbox", Icon: Inbox },
];

const TAB_COMPONENTS = {
  site: SiteAndNavEditor,
  hero: HeroAndToolsEditor,
  about: AboutEditor,
  services: ServicesEditor,
  projects: ProjectsEditor,
  process: ProcessAndTestimonialsEditor,
  cta: CtaAndContactEditor,
  theme: ThemeEditor,
  inbox: InboxEditor,
};

/**
 * Full-featured client-side Admin Dashboard for editing every section,
 * managing projects/services/testimonials, inspecting inbox submissions,
 * customizing theme tokens, and exporting updated content.js / JSON backups.
 */
export default function AdminDashboard({ onExit, onLogout }) {
  const {
    content,
    messages,
    replaceContent,
    setTheme,
    resetContent,
    exportContentJs,
    exportBackupJson,
  } = useContent();

  const [activeTab, setActiveTab] = useState("site");
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusBanner, setStatusBanner] = useState("");
  const importRef = useRef(null);

  const unreadCount = messages.filter((m) => !m.read).length;
  const ActiveEditor = TAB_COMPONENTS[activeTab] || SiteAndNavEditor;

  const handleImportJson = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed.content) {
          replaceContent(parsed.content);
          if (parsed.theme) setTheme({ ...defaultTheme, ...parsed.theme });
        } else {
          replaceContent(parsed);
        }
        setStatusBanner("Backup imported and applied to live site.");
      } catch {
        setStatusBanner("Invalid JSON file. Please choose a valid backup.");
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    resetContent();
    setConfirmReset(false);
    setStatusBanner("All content and theme colors reset to defaults.");
  };

  const summaryStats = [
    { label: "Nav Links", value: content.nav.links.length },
    { label: "Services", value: content.services.items.length },
    { label: "Projects", value: content.projects.items.length },
    { label: "Testimonials", value: content.testimonials.items.length },
    { label: "Inbox", value: messages.length },
  ];

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-40 border-b border-text/[0.08] bg-bg/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-2 rounded-full border border-text/[0.12] bg-text/[0.04] px-4 py-2 font-heading text-xs font-semibold text-text transition-colors hover:border-accent/50 hover:bg-accent/15"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-accent" />
              <span>View Live Site</span>
            </button>
            <div>
              <h1 className="font-heading text-base font-bold text-text sm:text-lg">
                Portfolio Admin
              </h1>
              <p className="text-xs text-text/55">
                Auto-saved locally in browser
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={onLogout}
              className="rounded-full border border-text/20 px-4 py-2 text-xs font-semibold hover:border-accent">
              Sign out
            </button>
            <input
              ref={importRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => importRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-full border border-text/[0.12] bg-text/[0.04] px-3.5 py-2 text-xs font-semibold text-text/85 transition-colors hover:border-accent/50"
            >
              <Upload className="h-3.5 w-3.5 text-accent" />
              <span>Import JSON</span>
            </button>
            <button
              type="button"
              onClick={exportBackupJson}
              className="inline-flex items-center gap-1.5 rounded-full border border-text/[0.12] bg-text/[0.04] px-3.5 py-2 text-xs font-semibold text-text/85 transition-colors hover:border-accent/50"
            >
              <FileJson className="h-3.5 w-3.5 text-accent" />
              <span>Backup JSON</span>
            </button>
            <button
              type="button"
              onClick={exportContentJs}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-heading text-xs font-semibold text-text transition-all hover:shadow-accent-glow"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export content.js</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              onBlur={() => setConfirmReset(false)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                confirmReset
                  ? "border-accent bg-accent/20 text-text"
                  : "border-text/[0.12] bg-text/[0.04] text-text/75 hover:border-accent/50"
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{confirmReset ? "Click again to confirm" : "Reset"}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Quick status / publish tip */}
        {statusBanner && (
          <div className="mb-6 flex items-center justify-between rounded-2xl border border-accent/40 bg-accent/15 px-5 py-3 text-sm text-text">
            <span>{statusBanner}</span>
            <button
              type="button"
              onClick={() => setStatusBanner("")}
              className="text-xs font-semibold text-accent hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Overview KPI strip */}
        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {summaryStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-text/[0.08] bg-text/[0.04] px-4 py-3.5"
            >
              <p className="font-heading text-2xl font-extrabold text-text">
                {stat.value}
              </p>
              <p className="text-xs text-text/55">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3">
            <nav
              aria-label="Admin sections"
              className="flex flex-wrap gap-2 lg:sticky lg:top-24 lg:flex-col"
            >
              {TABS.map(({ id, label, Icon }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-all ${
                      isActive
                        ? "border-accent/60 bg-accent/15 text-text shadow-accent-glow"
                        : "border-text/[0.08] bg-text/[0.03] text-text/70 hover:border-text/20 hover:text-text"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`h-4 w-4 ${
                          isActive ? "text-accent" : "text-text/50"
                        }`}
                      />
                      <span>{label}</span>
                    </span>
                    {id === "inbox" && unreadCount > 0 && (
                      <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 font-heading text-[11px] font-bold text-text">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                );
              })}

              <div className="mt-2 hidden rounded-2xl border border-text/[0.08] bg-text/[0.03] p-4 text-xs leading-relaxed text-text/60 lg:block">
                <p className="font-heading font-semibold text-text/85">
                  Publishing Changes
                </p>
                <p className="mt-1.5">
                  Edits preview immediately in this browser. Click{" "}
                  <strong className="text-text">Export content.js</strong> and
                  replace{" "}
                  <code className="text-accent">src/data/content.js</code> to
                  publish permanently.
                </p>
              </div>
            </nav>
          </aside>

          {/* Active Editor */}
          <div className="lg:col-span-9">
            <ActiveEditor />
          </div>
        </div>
      </main>
    </div>
  );
}
