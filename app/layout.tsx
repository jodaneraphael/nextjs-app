import "./globals.css";

export const metadata = {
  title: "NextDashboard",
  description: "Next.js dashboard prototype",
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
