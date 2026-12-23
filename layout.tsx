import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'School MedSafe | ห้องพยาบาลออนไลน์',
  description: 'ระบบคัดกรองอาการและความปลอดภัยในการใช้ยาในโรงเรียน',
  applicationName: 'School MedSafe'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
