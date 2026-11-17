import "./globals.css";
import Navbar from "./components/Navbar";
import IntroAnimation from "./components/IntroAnimation";

export const metadata = {
  title: "FarmLink Pakistan – Empowering Farmers",
  description: "Real-time market prices, AI crop advice, and direct marketplace for Pakistani farmers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <IntroAnimation>
          <Navbar />
          {children}
        </IntroAnimation>
      </body>
    </html>
  );
}