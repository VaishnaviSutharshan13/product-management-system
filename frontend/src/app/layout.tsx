import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Product Management System',
  description: 'Technical assignment app using Next.js + NestJS',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
