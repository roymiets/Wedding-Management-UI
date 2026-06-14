import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

function VendorCard({ vendor }) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition">

     <img
  src={vendor.images[0]}
  alt={vendor.name}
  className="h-48 w-full object-cover"
/>

      <CardContent className="p-5">

        <div className="flex justify-between">

          <h3 className="font-bold text-lg">
            {vendor.name}
          </h3>

          <span>
            ⭐ {vendor.rating}
          </span>

        </div>

        <p className="mt-2 text-muted-foreground">
          {vendor.city}
        </p>

        <Badge className="mt-3">
          {vendor.category}
        </Badge>

        <p className="mt-4 font-semibold">
          {vendor.price}
        </p>

        <Link
          to={`/vendors/${vendor.id}`}
          className="mt-4 inline-block text-sm font-medium"
        >
          View Details →
        </Link>

      </CardContent>

    </Card>
  );
}

export default VendorCard;