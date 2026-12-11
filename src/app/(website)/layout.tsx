import Footer from "@/components/layout/Footer";
import GuestGuard from "@/components/providers/GuestGuard";
import Header from "@/components/layout/Header";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <GuestGuard>
      <Header />
      <main>{children}</main>
      <Footer />
    </GuestGuard>
  );
};

export default HomeLayout;