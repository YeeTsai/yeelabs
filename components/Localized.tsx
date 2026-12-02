"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/app/context/LanguageContext";

// Lets server components show language-dependent copy without becoming client components.
export default function Localized({ en, zh }: { en: ReactNode; zh: ReactNode }) {
  const { language } = useLanguage();
  return <>{language === "zh" ? zh : en}</>;
}
