import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/layout/Footer";
function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default MainLayout;