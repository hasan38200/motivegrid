import "./globals.css";

export const metadata = {
  title: "MotivGrid · Free Growth Leak Audit",
  description: "Free 30-minute Growth Leak Audit for founders and product owners. Find where your funnel or store loses revenue and get a path to scaling within 90 days.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" />
        
      </head>
      <body>{children}</body>
    </html>
  );
}
