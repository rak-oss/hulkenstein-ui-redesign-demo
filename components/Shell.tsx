'use client';


import React, { createContext, useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import bn from '@/messages/bn.json';
import en from '@/messages/en.json';

type Locale = 'bn' | 'en';

type Prefs = {
  locale: Locale;
  setLocale: (x: Locale) => void;
  dark: boolean;
  setDark: (x: boolean) => void;
  unread: number;
  setUnread: (x: number) => void;
};

const C = createContext<Prefs>({
  locale: 'bn',
  setLocale: () => {},
  dark: false,
  setDark: () => {},
  unread: 2,
  setUnread: () => {},
});

export const usePrefs = () => useContext(C);

const nav = [
  ['/', 'dashboard', '⌂'],
  ['/courses', 'courses', '▣'],
  ['/library', 'library', '▤'],
  ['/exams', 'exams', '◷'],
  ['/progress', 'progress', '▥'],
] as const;

function isActive(path: string, href: string) {
  if (href === '/') return path === '/';
  return path === href || path.startsWith(href + '/');
}

export function Shell({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('bn');
  const [dark, setDark] = useState(false);
  const [unread, setUnread] = useState(2);
  const path = usePathname();

  useEffect(() => {
    const l = localStorage.getItem('hulken-locale') as Locale | null;
    if (l === 'bn' || l === 'en') setLocale(l);
    setDark(document.documentElement.classList.contains('dark'));
    const u = localStorage.getItem('hulken-unread');
    if (u !== null) setUnread(Number(u) || 0);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    localStorage.setItem('hulken-locale', locale);
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('hulken-theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    localStorage.setItem('hulken-unread', String(unread));
  }, [unread]);

  const t = locale === 'bn' ? bn : en;

  return (
    <C.Provider value={{ locale, setLocale, dark, setDark, unread, setUnread }}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="shell">
        <aside className="sidebar">
          <Link href="/" className="brand">
            <span className="mark">H</span>
            <b>Hulkenstein</b>
          </Link>
          <nav>
            {nav.map(([href, key, icon]) => (
              <Link key={href} href={href} className={isActive(path, href) ? 'active' : ''}>
                <span aria-hidden="true">{icon}</span>
                {t[key]}
              </Link>
            ))}
            <Link href="/mistakes" className={isActive(path, '/mistakes') ? 'active' : ''}>
              <span aria-hidden="true">✎</span>
              {t.mistakes}
            </Link>
          </nav>
          <p className="sidebar-note">{t.demoData}</p>
        </aside>
        <header className="topbar">
          <Link href="/" className="mobile-brand">
            <span className="mark">H</span>
            <b>Hulkenstein</b>
          </Link>
          <div className="top-actions">
            <Link aria-label={t.search} title={t.search} href="/search">
              ⌕
            </Link>
            <button
              type="button"
              aria-label={t.language}
              onClick={() => setLocale(locale === 'bn' ? 'en' : 'bn')}
            >
              বাংলা | EN
            </button>
            <button
              type="button"
              aria-label={t.theme}
              title={t.theme}
              onClick={() => setDark(!dark)}
            >
              {dark ? '☀' : '◐'}
            </button>
            <Link aria-label={t.notifications} className="bell" href="/notifications">
              ♧
              {unread > 0 ? <i>{unread}</i> : null}
            </Link>
            <Link aria-label={t.profile} className="avatar" href="/profile">
              র
            </Link>
          </div>
        </header>
        <div className="demo-banner">ⓘ {t.demo}</div>
        <main id="main" className="main">
          {children}
        </main>
        <nav className="bottom-nav" aria-label={t.menu}>
          {nav.map(([href, key, icon]) => (
            <Link key={href} href={href} className={isActive(path, href) ? 'active' : ''}>
              <span aria-hidden="true">{icon}</span>
              <small>{href === '/' ? t.home : t[key]}</small>
            </Link>
          ))}
        </nav>
      </div>
      <style jsx global>{`
        .shell { min-height: 100vh; }
        .sidebar {
          position: fixed; inset: 0 auto 0 0; width: 238px;
          background: var(--surface); border-right: 1px solid var(--line);
          padding: 22px 16px; display: flex; flex-direction: column; z-index: 15;
        }
        .brand, .mobile-brand {
          display: flex; align-items: center; gap: 10px; color: var(--green);
          font-family: Poppins, sans-serif; font-size: 19px; margin: 0 0 35px;
        }
        .mark {
          display: inline-grid; place-items: center; width: 34px; height: 34px;
          border-radius: 9px; background: var(--green); color: white;
          font-weight: 700; transform: rotate(-5deg);
        }
        .sidebar nav { display: grid; gap: 6px; }
        .sidebar nav a {
          display: flex; align-items: center; gap: 13px; min-height: 46px;
          padding: 8px 12px; border-radius: 9px; font-weight: 600;
        }
        .sidebar nav a.active, .bottom-nav a.active {
          background: var(--wash); color: var(--green);
        }
        .sidebar-note { margin-top: auto; color: var(--muted); font-size: 14px; }
        .topbar {
          height: 66px; position: fixed; z-index: 14; top: 0; left: 238px; right: 0;
          background: var(--surface); border-bottom: 1px solid var(--line);
          display: flex; align-items: center; justify-content: flex-end; padding: 0 28px;
        }
        .top-actions { display: flex; align-items: center; gap: 18px; }
        .top-actions > a, .top-actions > button {
          display: grid; place-items: center; min-width: 44px; min-height: 44px;
          background: transparent; border: 0; color: var(--text); font-size: 19px;
        }
        .top-actions > button:nth-child(2) { font-size: 14px; font-weight: 600; }
        .bell { position: relative; }
        .bell i {
          position: absolute; top: 1px; right: 0; border-radius: 99px;
          background: #DC2626; color: white; font-size: 12px; font-style: normal;
          width: 18px; height: 18px; display: grid; place-items: center;
        }
        .avatar {
          background: var(--wash) !important; border-radius: 50%;
          color: var(--green) !important; font-weight: 700;
        }
        .demo-banner {
          position: fixed; z-index: 13; top: 66px; left: 238px; right: 0;
          min-height: 38px; display: grid; place-items: center;
          background: #0E430E; color: white; font-weight: 600;
          font-size: 14px; text-align: center; padding: 5px 12px;
        }
        .main { margin-left: 238px; padding: 128px 30px 40px; max-width: 1500px; min-height: 100vh; }
        .bottom-nav, .mobile-brand { display: none; }
        @media (max-width: 1023px) {
          .sidebar { display: none; }
          .topbar { left: 0; height: 58px; padding: 0 12px; justify-content: space-between; }
          .mobile-brand { display: flex; font-size: 17px; margin: 0; }
          .mobile-brand .mark { width: 30px; height: 30px; }
          .top-actions { gap: 4px; }
          .top-actions > a, .top-actions > button { min-width: 40px; font-size: 17px; }
          .demo-banner { left: 0; top: 58px; min-height: 38px; font-size: 13px; }
          .main { margin: 0; padding: 116px 16px 105px; }
          .bottom-nav {
            position: fixed; z-index: 25; bottom: 0; left: 0; right: 0; height: 76px;
            background: var(--surface); border-top: 1px solid var(--line);
            display: grid; grid-template-columns: repeat(5, 1fr);
            padding: 4px 5px max(4px, env(safe-area-inset-bottom));
          }
          .bottom-nav a {
            display: flex; flex-direction: column; align-items: center; justify-content: center;
            gap: 2px; border-radius: 8px; min-width: 44px; min-height: 44px; font-size: 18px;
          }
          .bottom-nav small { font-size: 14px; line-height: 1.3; font-weight: 600; }
          .page-title { font-size: 26px; }
          .card { padding: 16px; }
        }
      `}</style>
    </C.Provider>
  );
}
