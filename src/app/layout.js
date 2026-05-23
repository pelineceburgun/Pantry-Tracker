import './globals.css';
import ThemeRegistry from '../components/ThemeRegistry';

export const metadata = {
  title: 'Pantry Tracker',
  description: 'Track your pantry items, stock levels and expiry dates',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
