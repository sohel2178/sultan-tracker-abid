import { Hind_Siliguri } from "next/font/google";
import "./globals.css";

const bangla = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  variable: "--font-bangla",
  weight: ["400", "600", "700"],
  display: "swap",
});

// Inline SVG favicon (navigation arrow on brand orange) — avoids a separate /favicon.ico CDN request.
const favicon =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#ff8a1f"/><path d="M24 8 7 15l7 3 3 7z" fill="#10200a"/></svg>'
  );

export const metadata = {
  title: "Sultan Tracker | গাড়ি নিরাপত্তায় এক ধাপ এগিয়ে",
  description:
    "রিয়েল-টাইম GPS ট্র্যাকিং, ইঞ্জিন কন্ট্রোল, জিও-ফেন্স ও স্মার্ট অ্যালার্ট—সবকিছু এক অ্যাপে।",
  icons: { icon: favicon },
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body className={bangla.variable}>{children}</body>
    </html>
  );
}
