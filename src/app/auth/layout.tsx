import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Auth - DuckBuck",
  description: "Authentication page for DuckBuck mobile app",
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="auth-layout">
      {children}
    </div>
  );
}