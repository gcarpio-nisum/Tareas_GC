import './globals.css';

export const metadata = {
  title: 'Kanban MVP',
  description: 'A simple, elegant Kanban board MVP',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
