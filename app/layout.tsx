import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ModeToggle } from "@/components/theme-toggle-button";
import NavBar from "@/components/nav-bar";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Todo App",
  description: "Manage todo list",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="h-screen antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NavBar />
          <main className="max-w-4xl flex-col mx-auto mt-10">{children}</main>
          <Toaster />
          <div className="fixed right-4 bottom-4 px-2">
            <ModeToggle />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
