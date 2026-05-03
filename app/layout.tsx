import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Loan Payment Optimizer",
  description: "Optimize student loan payments to minimize total interest. Analyze multiple loans and get personalized repayment strategies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="14c7656e-6c99-49ea-ae29-1e39aa12fa38"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
