import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { UserProvider } from "../lib/userContext";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "CampusMart – Student Second-Hand Marketplace",
  description: "Buy Smart. Sell Easy. Reuse More. Campus marketplace for students to buy and sell used books, electronics, stationery, and dorm gear.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-campus-bg text-campus-text min-h-screen flex flex-col antialiased">
        <UserProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: "#FFFFFF",
                color: "#292326",
                border: "1px solid #E9DDE0",
                fontSize: "14px",
              },
            }}
          />
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </UserProvider>
      </body>
    </html>
  );
}
