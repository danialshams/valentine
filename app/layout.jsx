import "./globals.css";

export const metadata = {
  title: "یه قرار دونفره 💗",
  description: "یک دعوت کوچولو و مخصوص تو.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
