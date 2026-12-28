import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import en from "@/locales/en.json";
import es from "@/locales/es.json";

const DICTIONARIES = { en, es };
const STORAGE_KEY = "portfolio_lang";

const getInitialLanguage = () => {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "es") return saved;
  } catch {
    // Ignore storage access errors
  }
  const browserLang = window.navigator?.language?.toLowerCase() || "";
  return browserLang.startsWith("es") ? "es" : "en";
};

const getByPath = (obj, path) => {
  return path.split(".").reduce((acc, part) => {
    if (acc && Object.prototype.hasOwnProperty.call(acc, part)) {
      return acc[part];
    }
    return undefined;
  }, obj);
};

const LanguageContext = createContext({
  lang: "en",
  setLang: () => {},
  t: (key) => key,
  dict: en,
});

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(getInitialLanguage);

  const setLang = useCallback((nextLang) => {
    if (nextLang !== "en" && nextLang !== "es") return;
    setLangState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const dict = DICTIONARIES[lang] || en;

  const t = useCallback(
    (key, params) => {
      let value = getByPath(dict, key);
      if (value === undefined) {
        value = getByPath(en, key);
      }
      if (typeof value !== "string") return value ?? key;
      if (!params) return value;
      return Object.entries(params).reduce(
        (str, [paramKey, paramVal]) =>
          str.replace(new RegExp(`\\{${paramKey}\\}`, "g"), String(paramVal)),
        value,
      );
    },
    [dict],
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dict }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
