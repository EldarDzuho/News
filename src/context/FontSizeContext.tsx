"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

interface FontSizeContextValue {
  fontSize: number;
  increase: () => void;
  decrease: () => void;
}

const FontSizeContext = createContext<FontSizeContextValue>({
  fontSize: 18,
  increase: () => {},
  decrease: () => {},
});

const MIN_SIZE = 16;
const MAX_SIZE = 28;
const STEP = 2;

export function FontSizeProvider({ children }: { children: ReactNode }) {
  const [fontSize, setFontSize] = useState(18);

  const increase = useCallback(() => {
    setFontSize((prev) => Math.min(prev + STEP, MAX_SIZE));
  }, []);

  const decrease = useCallback(() => {
    setFontSize((prev) => Math.max(prev - STEP, MIN_SIZE));
  }, []);

  return (
    <FontSizeContext.Provider value={{ fontSize, increase, decrease }}>
      <div style={{ fontSize: `${fontSize}px` }}>{children}</div>
    </FontSizeContext.Provider>
  );
}

export function useFontSize() {
  return useContext(FontSizeContext);
}
