import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
          title: {
                    default: "Namma Dabba",
                    template: "%s · Namma Dabba"
          },
          description: "Fresh Home-Cooked Meals Delivered Daily.",
          metadataBase: new URL("https://nammadabba.example")
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
          return (
                    <html lang="en" suppressHydrationWarning>
                              <body>
                                        <ThemeProvider>{children}</ThemeProvider>
                              </body>
                    </html>
          );
}

