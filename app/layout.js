import "./globals.css";

export const metadata = {
  title: "AIVORA AI",
  description: "One Platform. Infinite Intelligence."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
