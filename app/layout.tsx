import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sakshi Chavan — Software Developer",
  description:
    "BCS graduate and software developer based in Chhatrapati Sambhajinagar, building web applications, desktop tools and database-backed solutions with Python, PHP, MySQL, HTML, CSS and JavaScript.",
  openGraph: {
    title: "Sakshi Chavan — Software Developer",
    description:
      "Building practical web applications, desktop tools and database-backed solutions.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E8E4E0" },
    { media: "(prefers-color-scheme: dark)", color: "#141211" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${onest.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-svh font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
