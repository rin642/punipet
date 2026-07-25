import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ぷにペット - かわいい育成ゲーム',
  description: 'Next.js & TypeScriptで動く、ブラウザで遊べるかわいい手乗りペット育成ゲーム！',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🐥</text></svg>" />
      </head>
      <body className="min-h-screen antialiased selection:bg-pink-200">
        {children}
      </body>
    </html>
  );
}
