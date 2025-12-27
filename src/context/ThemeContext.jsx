import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "dark";
    }
    return "dark";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    const meta = window.document.querySelector('meta[name="color-scheme"]');
    if (theme === "dark") {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
      if (meta) {
        meta.setAttribute("content", "dark");
      }
    } else {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
      if (meta) {
        meta.setAttribute("content", "light");
      }
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
