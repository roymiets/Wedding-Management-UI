import { Camera, Building2, Utensils, Music4 } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  {
    title: "Photographers",
    category: "Photography",
    icon: Camera,
  },
  {
    title: "Venues",
    category: "Venue",
    icon: Building2,
  },
  {
    title: "Caterers",
    category: "Catering",
    icon: Utensils,
  },
  {
    title: "Entertainment",
    category: "Entertainment",
    icon: Music4,
  },
];

function Categories() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">

        <h2 className="text-3xl font-bold text-center">
          Browse Categories
        </h2>

        <div className="grid md:grid-cols-4 gap-6 mt-10">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.title}
                to={`/vendors?category=${category.category}`}
                className="border rounded-xl p-8 text-center hover:shadow-lg transition block"
              >
                <Icon className="mx-auto h-10 w-10 mb-4" />

                <h3 className="font-semibold">
                  {category.title}
                </h3>
              </Link>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Categories;