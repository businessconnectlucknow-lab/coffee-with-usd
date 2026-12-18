import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Coffee With USD | Good Talk. Real Impact.', description: 'A Lucknow podcast exploring society, politics, health, business and the people shaping tomorrow.' };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
