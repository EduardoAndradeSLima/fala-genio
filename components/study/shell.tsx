import { Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import './study.css';
import './hub.css';
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap' });
export function StudyShell({ children }: { children: ReactNode }) {
  return <main className={'study ' + jakarta.className}>{children}</main>;
}
