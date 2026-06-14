import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Home/Hero";
import Categories from "@/components/home/Categories";
import FeaturedVendors from "@/components/home/FeaturedVendors";
import SearchSection from "@/components/home/SearchSection";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <SearchSection />
      <Categories />
      <FeaturedVendors />
    </>
  );
}

export default Home;