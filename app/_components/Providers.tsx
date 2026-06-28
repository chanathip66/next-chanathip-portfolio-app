"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Lang = "th" | "en" | "vn";

const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "th", setLang: () => {} });

export function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("th");

  useEffect(() => {
    const l = localStorage.getItem("lang") as Lang | null;
    if (l) setLang(l);
  }, []);

  const handleSetLang = (l: Lang) => {
    setLang(l);
    localStorage.setItem("lang", l);
  };

  return (
    <LangCtx.Provider value={{ lang, setLang: handleSetLang }}>
      {children}
    </LangCtx.Provider>
  );
}

export const useLang = () => useContext(LangCtx);
