"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("purple");
  const [isDark, setIsDark] = useState(true);

  // Background colors
  const back = isDark
    ? {
        1: "bg-[#000000]",
        2: "bg-[#181818]",
      }
    : {
        1: "bg-[#ffffff]",
        2: "bg-[#edebeb]",
      };

  // Foreground color
  const fore =
    theme === "red"
      ? "bg-[#d63333]"
      : theme === "blue"
        ? "bg-[#336fd6]"
        : "bg-[#9333ea]";

  useEffect(() => {
    const storedTheme = localStorage.getItem(
      "chat_color_theme"
    );

    const storedDayMode = localStorage.getItem(
      "chat_day_mode"
    );

    const parsedTheme = Number(storedTheme);

    let nextTheme = "purple";
    let nextIsDark = true;

    if (
      storedTheme !== null &&
      Number.isInteger(parsedTheme) &&
      parsedTheme >= 1 &&
      parsedTheme <= 6
    ) {
      nextTheme =
        parsedTheme === 1 || parsedTheme === 3
          ? "blue"
          : parsedTheme === 5 || parsedTheme === 6
            ? "purple"
            : "red";

      nextIsDark =
        parsedTheme === 1 ||
        parsedTheme === 2 ||
        parsedTheme === 5;
    }

    if (storedDayMode !== null) {
      nextIsDark = storedDayMode !== "true";
    }

    setTheme(nextTheme);
    setIsDark(nextIsDark);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        isDark,
        setIsDark,
        back,
        fore,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}