import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'CareerHub — Find work that moves you', description: 'A modern job portal connecting talented people with great teams.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}