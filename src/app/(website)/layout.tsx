import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default HomeLayout;