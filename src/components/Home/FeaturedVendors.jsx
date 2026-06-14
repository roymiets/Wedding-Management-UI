import { Card, CardContent } from "@/components/ui/card";
import { vendors } from "@/data/vendors";

function FeaturedVendors() {
  return (
    <section className="py-20 bg-muted/30">

      <div className="container mx-auto px-6">

        <h2 className="text-3xl font-bold text-center">
          Featured Vendors
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          {vendors.map((vendor) => (
            <Card key={vendor.id}>
              <CardContent className="p-6">

                <h3 className="text-xl font-semibold">
                  {vendor.name}
                </h3>

                <p className="mt-2 text-muted-foreground">
                  {vendor.category}
                </p>

                <p className="mt-4 font-bold">
                  {vendor.price}
                </p>

              </CardContent>
            </Card>
          ))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedVendors;