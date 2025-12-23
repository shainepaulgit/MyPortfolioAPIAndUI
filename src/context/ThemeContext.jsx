import { createContext, useContext, useLayoutEffect, useState } from "react";
import { createTheme } from "@mui/material/styles";

const ThemeContext = createContext();
export const useThemeContext = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(localStorage.getItem("theme") || "light");
  const [accent, setAccent] = useState(localStorage.getItem("accent") || "blue");

  // ✅ Accent map: Each key stores both name and color value
  const accentMap = {
    green: { name: "Green", value: "#00b57e" },
    pink: { name: "Pink", value: "#ff4fa3" },
    red: { name: "Red", value: "#ff3b30" },
    blue: { name: "Blue", value: "#0d6efd" },
    violet: { name: "Violet", value: "#8a2be2" },
    orange: { name: "Orange", value: "#ff9500" },
  };

  // ✅ Access the value easily
  const accentColor = accentMap[accent]?.value || accentMap.blue.value;

  useLayoutEffect(() => {
    const rgb = accentColor
      .slice(1)
      .match(/.{2}/g)
      .map((x) => parseInt(x, 16))
      .join(",");

    const root = document.documentElement;
    root.style.setProperty("--accent", accentColor);
    root.style.setProperty("--accent-rgb", rgb);
    root.style.setProperty("--bs-primary", accentColor);
    root.style.setProperty("--bs-primary-rgb", rgb);
    root.style.setProperty("--bs-link-color", accentColor);
    root.style.setProperty("--bs-link-hover-color", `rgba(${rgb}, 0.8)`);
    root.style.setProperty("--bs-focus-ring-color", `rgba(${rgb}, 0.35)`);

    document.body.setAttribute("data-bs-theme", mode);
    localStorage.setItem("theme", mode);
    localStorage.setItem("accent", accent);
  }, [mode, accent, accentColor]);

  const muiTheme = createTheme({
    palette: {
      mode,
      primary: { main: accentColor },
      background: {
        default: mode === "light" ? "#f8f9fa" : "#121212",
        paper: mode === "light" ? "#ffffff" : "#1e1e1e",
      },
    },
    transitions: { duration: { short: 200 } },
  });

  return (
    <ThemeContext.Provider
      value={{
        mode,
        toggleTheme: () => setMode((p) => (p === "light" ? "dark" : "light")),
        accent,
        changeAccent: setAccent,
        muiTheme,
        accentMap,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
