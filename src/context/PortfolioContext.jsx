import { createContext, useContext, useMemo } from "react";

const PortfolioContext = createContext(null);
const ThemeContext = createContext(null);

export function PortfolioProvider({ value, children }) {
  const portfolio = useMemo(
    () => ({
      language: value.language,
      setLanguage: value.setLanguage,
      t: value.t,
      commercialPreview: value.commercialPreview,
    }),
    [value.commercialPreview, value.language, value.setLanguage, value.t],
  );
  const theme = useMemo(
    () => ({ theme: value.theme, setTheme: value.setTheme }),
    [value.setTheme, value.theme],
  );

  return (
    <ThemeContext.Provider value={theme}>
      <PortfolioContext.Provider value={portfolio}>{children}</PortfolioContext.Provider>
    </ThemeContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return context;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside PortfolioProvider");
  }
  return context;
}
