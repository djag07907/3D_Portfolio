import { createContext, useContext, useState } from "react";

const ViewModeContext = createContext({
  mode: "3d",
  setMode: () => {},
  toggleMode: () => {},
});

export const ViewModeProvider = ({ children }) => {
  const [mode, setMode] = useState("3d");

  const toggleMode = () => {
    setMode((prev) => (prev === "3d" ? "2d" : "3d"));
  };

  return (
    <ViewModeContext.Provider value={{ mode, setMode, toggleMode }}>
      {children}
    </ViewModeContext.Provider>
  );
};

export const useViewMode = () => useContext(ViewModeContext);
