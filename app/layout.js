import { Hind_Siliguri, Manrope } from "next/font/google";
import "./globals.css";

const bangla = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  variable: "--font-bangla",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata = {
  title: "Sultan Tracker | গাড়ি নিরাপত্তায় এক ধাপ এগিয়ে",
  description:
    "রিয়েল-টাইম GPS ট্র্যাকিং, ইঞ্জিন কন্ট্রোল, জিও-ফেন্স ও স্মার্ট অ্যালার্ট—সবকিছু এক অ্যাপে।",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body className={`${bangla.variable} ${manrope.variable}`}>{children}</body>
    </html>
  );
}
