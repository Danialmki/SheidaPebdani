import { AboutPageTheme } from "@/components/about-page-theme";

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AboutPageTheme />
      {children}
    </>
  );
}
