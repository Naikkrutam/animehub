// src/context/ThemeContext.js
import React, {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";
import {
  DarkTheme as NavDarkTheme,
  DefaultTheme as NavDefaultTheme,
} from "@react-navigation/native";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark((prev) => !prev);

  const navigationTheme = isDark ? NavDarkTheme : NavDefaultTheme;

  const value = useMemo(
    () => ({
      isDark,
      toggleTheme,
      navigationTheme,
    }),
    [isDark]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useThemeMode = () => useContext(ThemeContext);
