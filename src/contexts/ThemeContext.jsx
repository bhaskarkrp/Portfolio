import React, { createContext, useEffect, useState } from "react";

import { themeData } from "../data/themeData";

export const ThemeContext = createContext();

const STORAGE_KEY = "theme-mode";

// Saved choice first, then the OS preference, then dark
const getInitialMode = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch (e) {
    // localStorage unavailable (private mode etc.)
  }
  if (window.matchMedia?.("(prefers-color-scheme: light)").matches) {
    return "light";
  }
  return "dark";
};

function ThemeContextProvider(props) {
  const [mode, setMode] = useState(getInitialMode);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const theme = mode === "light" ? themeData.lightTheme : themeData.theme;

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = mode;
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch (e) {
      // ignore
    }
  }, [mode]);

  const toggleTheme = () => setMode((m) => (m === "dark" ? "light" : "dark"));

  const setHandleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  const value = { theme, mode, toggleTheme, drawerOpen, setHandleDrawer };
  return (
    <ThemeContext.Provider value={value}>{props.children}</ThemeContext.Provider>
  );
}

export default ThemeContextProvider;
