import { vendors } from "../../data/vendors";
import VendorCard from "../../components/VendorCard/VendorCard";

function Vendors() {
  return (
    <div>
      <h1>Wedding Vendors</h1>

      {vendors.map((vendor) => (
        <VendorCard
          key={vendor.id}
          vendor={vendor}
        />
      ))}
    </div>
  );
}

export default Vendors;