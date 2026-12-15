import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

// Refresh cached pages hourly so new Sanity content shows up without a deploy.
export const revalidate = 3600;

interface PublicLayoutProps {
  children: React.ReactNode;
}

export default function PublicLayout({
  children,
}: PublicLayoutProps) {
  return (
    <>
      <Navbar />

      <main className="bg-white">
        {children}
      </main>
      <Footer />
    </>
  );
}