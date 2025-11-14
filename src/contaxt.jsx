import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

const getInitialDarkMode = () => {
  // ユーザーがダークモードを好む設定になっているか判定
  const prefersDarkMode = window.matchMedia(
    `(prefers-color-scheme: dark)`
  ).matches;
  console.log(prefersDarkMode);

  // ローカルストレージから “darktheme” の設定を取得
  const storeDarkMode = localStorage.getItem("darktheme");

  // ローカルストレージに設定がなければ、ユーザーのブラウザ設定を返す
  if (storeDarkMode === null) {
    return prefersDarkMode;
  }

  // それ以外（ストレージに “true” か “false” が入っていたら）、
  // 文字列を真偽値に変換して返す
  return storeDarkMode === "true";
};

export const AppProvider = ({ children }) => {
  const [isDarkTheme, setIsDarkTheme] = useState(getInitialDarkMode);
  const [search, setSearch] = useState("office");

  const toggleDarkTheme = () => setIsDarkTheme((prev) => !prev);

  useEffect(() => {
    const body = document.querySelector("body");
    body.classList.toggle("dark-theme", isDarkTheme);
    localStorage.setItem("darktheme", isDarkTheme);
    // console.log(body);
  }, [isDarkTheme]);

  return (
    <AppContext.Provider
      value={{ isDarkTheme, toggleDarkTheme, search, setSearch }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useGlobalContext = () => useContext(AppContext);
