import type { ReactNode } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { BookOpen, MessageSquare, Search } from './iconPaths';
import { Icon } from './Icon';
import { useEngine } from '../context/EngineContext';
import logoMark from '../assets/logo-mark.svg';
import toggleLight from '../assets/theme-toggle-light.svg';
import styles from './AppShell.module.css';

/** Figma Sidebar(1078:127) + System Controls + 면책 문구를 포함한 공통 레이아웃 */
export function AppShell() {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <main className={styles.main}>
        <SystemControls />
        <Outlet />
      </main>
    </div>
  );
}

function Sidebar() {
  return (
    <nav className={styles.sidebar} aria-label="주 메뉴">
      <Link to="/" className={styles.logo} aria-label="홈">
        <img src={logoMark} alt="" width={12.85} height={16.83} />
      </Link>
      <ul className={styles.nav}>
        <li>
          {/* 가이드 화면은 시안에 없음 */}
          <button type="button" className={styles.navItem} aria-label="가이드 (준비 중)" title="가이드 (준비 중)" aria-disabled>
            <Icon icon={BookOpen} />
          </button>
        </li>
        <li>
          <SidebarLink to="/chat" label="채팅" icon={<Icon icon={MessageSquare} />} />
        </li>
        <li>
          <SidebarLink to="/search" label="검색" icon={<Icon icon={Search} />} />
        </li>
      </ul>
    </nav>
  );
}

function SidebarLink({ to, label, icon }: { to: string; label: string; icon: ReactNode }) {
  return (
    <NavLink
      to={to}
      aria-label={label}
      title={label}
      className={({ isActive }) => [styles.navItem, isActive ? styles.navActive : ''].join(' ')}
    >
      {icon}
    </NavLink>
  );
}

function SystemControls() {
  const { connected } = useEngine();
  return (
    <div className={styles.systemControls}>
      <p className={styles.status} role="status">
        <span className={[styles.dot, connected ? styles.dotOn : ''].join(' ')} aria-hidden />
        {connected ? '분석 엔진 연결됨' : '분석 엔진 연결 끊김'}
      </p>
      {/* 다크 테마는 이번 범위에서 제외 — 시안 모양만 표시 */}
      <button
        type="button"
        className={styles.toggle}
        role="switch"
        aria-checked={false}
        aria-disabled
        aria-label="다크 테마 (준비 중)"
        title="다크 테마는 준비 중입니다"
      >
        <img src={toggleLight} alt="" width={60} height={29} />
      </button>
    </div>
  );
}

/** 하단 면책 문구 — 각 페이지가 콘텐츠 열 안에 배치 */
export function Disclaimer({ className }: { className?: string }) {
  return <p className={[styles.disclaimer, className ?? ''].join(' ')}>AI가 부정확한 정보를 제공할 수 있습니다.</p>;
}
