import "@/src/styles/globals.css";
import { ReactQueryProvider } from "@/src/lib/queryClient";
import { ThemeProvider } from "@/src/context/ThemeContext";

export const metadata = {
  title: "My Next.js App",
  description: "Next.js 15 Starter Template",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <ReactQueryProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
