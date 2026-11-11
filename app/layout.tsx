import type { Metadata } from 'next';
import { Tinos } from 'next/font/google';
import './globals.css';

const tinos = Tinos({
  weight: '400',
  style: 'normal',
});

export const metadata: Metadata = {
  title: 'Platinum Commission Calculator',
  description: 'A compensation calculator application.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={tinos.className}>
        {children}
      </body>
    </html>
  );
}
