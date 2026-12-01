import { createContext, useContext, useState, type ReactNode } from 'react';

type EngineState = {
  connected: boolean;
  setConnected: (connected: boolean) => void;
};

const EngineContext = createContext<EngineState | null>(null);

/**
 * 분석 엔진 연결 상태 (목업).
 * URL에 `?engine=off`를 붙이면 끊긴 상태로 시작한다 — 오류 화면(Search-06) 확인용.
 */
export function EngineProvider({ children }: { children: ReactNode }) {
  const [connected, setConnected] = useState(
    () => new URLSearchParams(window.location.search).get('engine') !== 'off',
  );
  return (
    <EngineContext.Provider value={{ connected, setConnected }}>{children}</EngineContext.Provider>
  );
}

export function useEngine() {
  const ctx = useContext(EngineContext);
  if (!ctx) throw new Error('useEngine must be used inside EngineProvider');
  return ctx;
}
