import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import VisitorTracker from "@/components/VisitorTracker";
import HeroToastProvider from "@/components/HeroToastProvider";
import WaterBackdrop from "@/components/WaterBackdrop";
import CustomCursor from "@/components/CustomCursor";

export const metadata = {
  title: "Shimul - CST Student | Full-Stack Developer Portfolio",
  description:
    "Hi, I'm Shimul, a CST student and passionate full-stack web developer building modern, responsive, and premium digital experiences using React, Next.js, and Tailwind CSS.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />

        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
          rel="stylesheet"
        />

        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (
                    theme === 'dark' ||
                    (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)
                  ) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })()
            `,
          }}
        />
      </head>

      <body className="min-h-full bg-[#050d14] text-white font-sans antialiased transition-colors duration-300">
        <ThemeProvider>
          <WaterBackdrop />
          <CustomCursor />
          <VisitorTracker />
          <HeroToastProvider />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}