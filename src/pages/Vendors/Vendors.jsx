import { Input } from "@/components/ui/input";
import VendorCard from "@/components/VendorCard/VendorCard";
import { vendors } from "@/data/vendors";
import { useEffect, useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "react-router-dom";

function Vendors() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("All");
  const [sortBy, setSortBy] = useState("none");

  const [searchParams] = useSearchParams();
  const categoryFromURL = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState(
    categoryFromURL || "All"
  );

  const categories = [
    "All",
    "Photography",
    "Venue",
    "Catering",
    "Entertainment",
  ];

  const cities = ["All", "Bangalore", "Mysore"];

  // Sync URL → state
  useEffect(() => {
    if (categoryFromURL) {
      setSelectedCategory(categoryFromURL);
    }
  }, [categoryFromURL]);

  const filteredVendors = vendors.filter((vendor) => {
    const matchesSearch = vendor.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      vendor.category === selectedCategory;

    const matchesCity =
      selectedCity === "All" ||
      vendor.city === selectedCity;

    return matchesSearch && matchesCategory && matchesCity;
  });

  const sortedVendors = [...filteredVendors].sort((a, b) => {
    if (sortBy === "rating") {
      return b.rating - a.rating;
    }

    if (sortBy === "price") {
      return (
        parseInt(a.price.replace(/[^0-9]/g, "")) -
        parseInt(b.price.replace(/[^0-9]/g, ""))
      );
    }

    return 0;
  });

  return (
    <MainLayout>
      <div className="container mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold">
          Wedding Vendors
        </h1>

        <p className="text-muted-foreground mt-2">
          Discover the best wedding professionals.
        </p>

        {/* Search */}
        <Input
          className="mt-6"
          placeholder="Search vendors..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* Category Buttons */}
        <div className="flex flex-wrap gap-3 mt-6">
          {categories.map((category) => (
            <Button
              key={category}
              variant={
                selectedCategory === category
                  ? "default"
                  : "outline"
              }
              onClick={() =>
                setSelectedCategory(category)
              }
            >
              {category}
            </Button>
          ))}
        </div>

        {/* City Filter */}
        <div className="mt-6">
          <select
            className="border px-3 py-2 rounded-md"
            value={selectedCity}
            onChange={(e) =>
              setSelectedCity(e.target.value)
            }
          >
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div className="mt-6 flex gap-4 items-center">
          <label className="font-medium">
            Sort By:
          </label>

          <select
            className="border px-3 py-2 rounded-md"
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value)
            }
          >
            <option value="none">None</option>
            <option value="rating">
              Rating (High → Low)
            </option>
            <option value="price">
              Price (Low → High)
            </option>
          </select>
        </div>

        {/* Vendor Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {sortedVendors.map((vendor) => (
            <VendorCard
              key={vendor.id}
              vendor={vendor}
            />
          ))}
        </div>

      </div>
    </MainLayout>
  );
}

export default Vendors;