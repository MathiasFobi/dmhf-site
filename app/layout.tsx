import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dominica Mental Health Foundation — In Honor of Mami Dominica Nkie",
  description:
    "The Dominica Mental Health Foundation, NFP was established in honor of Mami Dominica Nkie to advance awareness, dignity, and care for people living with dementia and other mental health conditions, while supporting caregivers, families, and older adults in Cameroon and underserved communities.",
  openGraph: {
    title: "Dominica Mental Health Foundation",
    description:
      "Awareness, dignity, and care for those living with dementia. In Honor of Mami Dominica Nkie.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
