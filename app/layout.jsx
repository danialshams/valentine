import "./globals.css";

export const metadata = {
  title: "A Little Love Letter",
  description: "یه نامه کوچولو، فقط برای تو.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
