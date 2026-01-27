import './globals.css';
import { StudyProvider } from '@/context/StudyContext';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <StudyProvider>{children}</StudyProvider>
      </body>
    </html>
  );
}
