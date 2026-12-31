import { createContext, useContext, useEffect, useState } from "react";
import { content as defaultContent } from "../data/content";

const STORAGE_CONTENT_KEY = "sandun_portfolio_edits_v3";
const LEGACY_CONTENT_KEY = "sandun_portfolio_content_v2";
const STORAGE_THEME_KEY = "sandun_portfolio_theme_v1";
const STORAGE_MESSAGES_KEY = "sandun_portfolio_messages_v1";
const CONTENT_REVISION = 1;

export const defaultTheme = {
  accent: "#096CED",
  bg: "#0D0D10",
  text: "#F5F6F8",
};

const ContentContext = createContext(null);

/**
 * Converts a 6-digit hex color (#RRGGBB) to space-separated RGB channels ("R G B")
 * so Tailwind opacity utilities stay synchronized with custom theme colors.
 */
function hexToRgbString(hex) {
  const clean = (hex || "").replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

function loadJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (Array.isArray(fallback)) {
      return Array.isArray(parsed) ? parsed : fallback;
    }
    return parsed && typeof parsed === "object" ? { ...fallback, ...parsed } : fallback;
  } catch {
    return fallback;
  }
}

function downloadTextFile(filename, text, mimeType) {
  const blob = new Blob([text], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Provides reactive portfolio content, theme tokens, contact inbox messages,
 * and import/export helpers backed by localStorage.
 */
function loadLegacySections() {
  // Older builds saved every section, even for visitors who never opened Admin.
  const previous = loadJson(LEGACY_CONTENT_KEY, null);
  if (!previous) return {};

  const sections = { ...previous };
  if (previous.projects?.items?.some(item => item.id === "baker-street-3d" && item.link === "#")) {
    delete sections.projects;
  }
  if (previous.site?.email === "hello@sandun.design") delete sections.site;
  if (previous.hero?.tagline === "Great design should feel invisible.") delete sections.hero;
  if (previous.about?.title === "Shaping Experiences That Make Life Simpler") delete sections.about;
  if (previous.testimonials?.items?.every(item => item.quote?.startsWith("Sample testimonial"))) {
    delete sections.testimonials;
  }
  if (previous.socials?.every(item => item.url === "#")) delete sections.socials;
  if (previous.footer?.copyright === "© 2026 Sandun Thiwanka") delete sections.footer;
  if (previous.process?.steps?.[1]?.description?.includes("AI-assisted directions")) delete sections.process;
  if (previous.contact?.form?.successTitle === "Message prepared (demo)") delete sections.contact;
  if (!previous.skillsVersion) {
    delete sections.services;
    delete sections.toolsSection;
    delete sections.nav;
    if (sections.hero) sections.hero = { ...sections.hero, specialties: defaultContent.hero.specialties };
  }
  return sections;
}

function loadContent() {
  const { contentRevision, ...edits } =
    loadJson(STORAGE_CONTENT_KEY, null) ?? loadLegacySections();
  const content = { ...defaultContent, ...edits };
  if (contentRevision === CONTENT_REVISION) return content;

  // Apply the published copy and project changes once for existing browsers.
  // Keep unrelated edits and allow further changes through Admin.
  return {
    ...content,
    hero: {
      ...content.hero,
      description: defaultContent.hero.description,
      specialties: defaultContent.hero.specialties,
    },
    about: {
      ...content.about,
      description: defaultContent.about.description,
      subtext: defaultContent.about.subtext,
    },
    services: {
      ...content.services,
      items: defaultContent.services.items,
      featureCard: defaultContent.services.featureCard,
    },
    projects: { ...content.projects, items: defaultContent.projects.items },
  };
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(loadContent);
  const [theme, setTheme] = useState(() =>
    loadJson(STORAGE_THEME_KEY, defaultTheme)
  );
  const [messages, setMessages] = useState(() =>
    loadJson(STORAGE_MESSAGES_KEY, [])
  );

  // Persist content to localStorage
  useEffect(() => {
    try {
      const edits = Object.fromEntries(
        Object.entries(content).filter(([key, value]) =>
          JSON.stringify(value) !== JSON.stringify(defaultContent[key])
        )
      );
      window.localStorage.setItem(
        STORAGE_CONTENT_KEY,
        JSON.stringify({ ...edits, contentRevision: CONTENT_REVISION })
      );
    } catch {
      // Ignore quota errors if very large base64 images are added
    }
  }, [content]);

  // Persist and apply CSS theme variables to :root
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, JSON.stringify(theme));
    } catch {
      // Ignore storage errors
    }

    const root = document.documentElement;
    const entries = [
      ["--color-accent", "--color-accent-rgb", theme.accent],
      ["--color-bg", "--color-bg-rgb", theme.bg],
      ["--color-text", "--color-text-rgb", theme.text],
    ];

    for (const [hexVar, rgbVar, value] of entries) {
      const rgb = hexToRgbString(value);
      if (rgb) {
        root.style.setProperty(hexVar, value);
        root.style.setProperty(rgbVar, rgb);
      }
    }
  }, [theme]);

  // Persist inbox messages
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage errors
    }
  }, [messages]);

  const updateSection = (sectionKey, updater) => {
    setContent((prev) => {
      const nextValue =
        typeof updater === "function" ? updater(prev[sectionKey]) : updater;
      return { ...prev, [sectionKey]: nextValue };
    });
  };

  const replaceContent = (newContent) => {
    setContent({ ...defaultContent, ...newContent });
  };

  const resetContent = () => {
    setContent(defaultContent);
    setTheme(defaultTheme);
    window.localStorage.setItem(
      STORAGE_CONTENT_KEY,
      JSON.stringify({ contentRevision: CONTENT_REVISION })
    );
    window.localStorage.removeItem(STORAGE_THEME_KEY);
  };

  const addMessage = ({ name, email, message }) => {
    const entry = {
      id: `msg_${Date.now()}`,
      name,
      email,
      message,
      createdAt: new Date().toISOString(),
      read: false,
    };
    setMessages((prev) => [entry, ...prev]);
  };

  const toggleMessageRead = (id) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, read: !m.read } : m))
    );
  };

  const deleteMessage = (id) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  const clearMessages = () => setMessages([]);

  const exportContentJs = () => {
    const serialized = `/**\n * Centralized content configuration for Sandun Jayawardhana's portfolio.\n * Generated from the built-in Admin Dashboard.\n */\nexport const content = ${JSON.stringify(
      content,
      null,
      2
    )};\n`;
    downloadTextFile("content.js", serialized, "application/javascript");
  };

  const exportBackupJson = () => {
    const payload = { content, theme, exportedAt: new Date().toISOString() };
    downloadTextFile(
      "portfolio-backup.json",
      JSON.stringify(payload, null, 2),
      "application/json"
    );
  };

  return (
    <ContentContext.Provider
      value={{
        content,
        theme,
        messages,
        setTheme,
        updateSection,
        replaceContent,
        resetContent,
        addMessage,
        toggleMessageRead,
        deleteMessage,
        clearMessages,
        exportContentJs,
        exportBackupJson,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error("useContent must be used inside a ContentProvider");
  }
  return ctx;
}
