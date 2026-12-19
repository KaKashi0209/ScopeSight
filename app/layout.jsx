import './globals.css';

export const metadata = {
  title: 'ScopeSight · Analyst console',
  description: 'Local workspace baselines, change history and evidence review.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
