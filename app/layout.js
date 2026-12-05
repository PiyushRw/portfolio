import './globals.css';

export const metadata = {
  title: 'Engineering Field Notes — Piyush Rawat',
  description: 'Engineering case studies by Piyush Rawat on document retrieval, semantic file organization, and network anomaly detection.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
