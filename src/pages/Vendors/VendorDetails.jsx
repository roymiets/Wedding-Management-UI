import { useParams } from "react-router-dom";
import { vendors } from "@/data/vendors";
import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

function VendorDetails() {
  const { id } = useParams();

  const vendor = vendors.find(
    (v) => v.id === Number(id)
  );
   console.log(id);

  if (!vendor) {
    return (
      <MainLayout>
        <div className="container mx-auto px-6 py-10">
          <h1 className="text-3xl font-bold">
            Vendor Not Found
          </h1>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-6 py-10">

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Images Section */}
          <div>

            <img
              src={vendor.images?.[0]}
              alt={vendor.name}
              className="w-full h-[450px] object-cover rounded-xl"
            />

            <div className="grid grid-cols-3 gap-4 mt-4">
              {vendor.images?.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="h-28 w-full object-cover rounded-lg"
                />
              ))}
            </div>

          </div>

          {/* Details Section */}
          <div>

            <Badge>
              {vendor.category}
            </Badge>

            <h1 className="text-4xl font-bold mt-4">
              {vendor.name}
            </h1>

            <p className="mt-3 text-muted-foreground">
              📍 {vendor.city}
            </p>

            <p className="mt-3 text-lg">
              ⭐ {vendor.rating}
            </p>

            <p className="mt-6 text-gray-700">
              {vendor.description}
            </p>

            <div className="mt-8">
              <h3 className="text-2xl font-bold">
                {vendor.price}
              </h3>
            </div>

            <div className="flex gap-4 mt-8">

              <Button size="lg">
                Book Now
              </Button>

              <Button
                variant="outline"
                size="lg"
              >
                Contact Vendor
              </Button>

            </div>

          </div>

        </div>

      </div>
    </MainLayout>
  );
}

export default VendorDetails;