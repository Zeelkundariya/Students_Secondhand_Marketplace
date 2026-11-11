import "./globals.css";

export const metadata = {
  title: "CampusMart – Student Second-Hand Marketplace",
  description: "Buy Smart. Sell Easy. Reuse More. Campus marketplace for students to buy and sell used books, electronics, stationery, and dorm gear.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-campus-bg text-campus-text min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
