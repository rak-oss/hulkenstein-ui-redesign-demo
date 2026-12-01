import './globals.css';
import type { Metadata } from 'next';
import { Shell } from '@/components/Shell';
export const metadata: Metadata = { title: 'Hulkenstein — Student Demo', description: 'Fictional student learning app demo' };
const themeScript = `(()=>{try{const t=localStorage.getItem('hulken-theme');if(t==='dark')document.documentElement.classList.add('dark');const l=localStorage.getItem('hulken-locale');if(l)document.documentElement.lang=l}catch(e){}})()`;
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="bn" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet"/></head><body><Shell>{children}</Shell></body></html> }
