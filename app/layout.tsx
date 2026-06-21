import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vrindavan — Weekend Farms Hyderabad",
  description:
    "Luxury 4BHK farmhouse near Shamirpet, Hyderabad. Pool, lawn for 300 guests, campfire nights. Book your weekend.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
