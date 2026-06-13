function VendorCard({ vendor }) {
  return (
    <div>
      <h3>{vendor.name}</h3>

      <p>{vendor.city}</p>

      <p>{vendor.price}</p>

      <p>⭐ {vendor.rating}</p>
    </div>
  );
}

export default VendorCard;