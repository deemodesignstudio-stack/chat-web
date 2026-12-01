import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { EngineProvider } from './context/EngineContext';
import { HomePage } from './pages/HomePage';
import { SearchPage } from './pages/SearchPage';
import './styles/global.css';

// 채팅 화면은 차트 라이브러리(Recharts)를 쓰므로 따로 불러온다
const ChatPage = lazy(() => import('./pages/ChatPage').then((m) => ({ default: m.ChatPage })));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EngineProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<HomePage />} />
            <Route path="search" element={<SearchPage />} />
            <Route
              path="chat"
              element={
                <Suspense fallback={null}>
                  <ChatPage />
                </Suspense>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </EngineProvider>
  </StrictMode>,
);
