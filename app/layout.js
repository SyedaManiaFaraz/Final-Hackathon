// app/layout.js
import "./globals.css";

export const metadata = {
  title: "Portfolio Builder",
  description: "Build your profile portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
