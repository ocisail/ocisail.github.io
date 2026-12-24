import { useEffect, useMemo, useState } from "react";
import {
  TRANSLATIONS,
  detectInitialLanguage,
  matchLanguageTag,
  type LangCode,
} from "./lib/i18n";
import {
  STUDIO_PRESETS,
  evaluateStudio,
  type PresetConfig,
  type StudioDefaults,
} from "./lib/oci";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { CommandStudio } from "./components/CommandStudio";
import { BentoFeatures } from "./components/BentoFeatures";
import { SpecTables } from "./components/SpecTables";
import { LlmsViewer } from "./components/LlmsViewer";
import { Footer } from "./components/Footer";

// 官网根组件：统一管理多语种探测/切换、跨标签页主题同步与 OCI 工作台实时状态
export function App() {
  const [lang, setLang] = useState<LangCode>(() => detectInitialLanguage());
  const [studioState, setStudioState] = useState<StudioDefaults>(() => ({
    registry: STUDIO_PRESETS[0].registry,
    namespace: STUDIO_PRESETS[0].namespace,
    naming: STUDIO_PRESETS[0].naming,
    profile: STUDIO_PRESETS[0].profile,
    repo: "",
    tag: "",
    username: "your-registry-user",
    ghRepo: "ocisail/ocisail",
    imagesText: STUDIO_PRESETS[0].imagesText,
    longFlags: true,
  }));

  const t = TRANSLATIONS[lang];
  const evaluated = useMemo(() => evaluateStudio(studioState), [studioState]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // 跨浏览器标签页同步主题与语言偏好
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === "color-scheme") {
        const meta = document.querySelector(
          'meta[name="color-scheme"]',
        ) as HTMLMetaElement | null;
        if (meta) {
          meta.content = e.newValue ?? "light dark";
        }
      } else if (e.key === "ocisail-lang") {
        const next = matchLanguageTag(e.newValue);
        if (next) setLang(next);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleSelectLang = (next: LangCode) => {
    setLang(next);
    try {
      localStorage.setItem("ocisail-lang", next);
    } catch {}
  };

  const handleUpdateStudio = (patch: Partial<StudioDefaults>) => {
    setStudioState((prev) => ({ ...prev, ...patch }));
  };

  const handleSelectPreset = (preset: PresetConfig) => {
    setStudioState((prev) => ({
      ...prev,
      registry: preset.registry,
      namespace: preset.namespace,
      naming: preset.naming,
      profile: preset.profile,
      imagesText: preset.imagesText,
    }));
  };

  return (
    <div className="flex min-h-dvh w-full max-w-full flex-col overflow-x-clip">
      <Navbar lang={lang} t={t} onSelectLang={handleSelectLang} />

      <main id="main-content" className="min-w-0 max-w-full flex-1">
        <Hero
          t={t}
          studioState={studioState}
          firstValid={evaluated.firstValid}
          hasError={evaluated.hasError}
          onSelectPreset={handleSelectPreset}
        />

        <CommandStudio
          t={t}
          state={studioState}
          outcomes={evaluated.outcomes}
          hasError={evaluated.hasError}
          commands={evaluated.commands}
          onChange={handleUpdateStudio}
          onSelectPreset={handleSelectPreset}
        />

        <BentoFeatures t={t} />

        <SpecTables t={t} onLoadPreset={handleSelectPreset} />

        <LlmsViewer t={t} />
      </main>

      <Footer t={t} />
    </div>
  );
}
