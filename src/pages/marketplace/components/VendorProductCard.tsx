interface VendorProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    originalPrice?: number;
    discount?: number;
    stock: number;
    image: string;
    vendor: {
      name: string;
      verified: boolean;
    };
    rating: number;
    reviews: number;
  };
  onProductClick: (id: number) => void;
}

const VendorProductCard = ({ product, onProductClick }: VendorProductCardProps) => {
  return (
    <div 
      onClick={() => onProductClick(product.id)}
      className="bg-white rounded-xl cursor-pointer active:scale-95 transition-transform"
      style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}
    >
      {/* Image */}
      <div className="relative aspect-square">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover rounded-t-xl"
        />
        {/* Stock Badge */}
        <div 
          className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-medium"
          style={{ backgroundColor: '#DCFCE7', color: '#16A34A' }}
        >
          {product.stock} in stock
        </div>
        {/* Discount Badge */}
        {product.discount && (
          <div 
            className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-bold"
            style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}
          >
            {product.discount}% OFF
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-2">
        {/* Title */}
        <p 
          className="text-xs font-semibold mb-1 line-clamp-2"
          style={{ color: '#003F7F' }}
        >
          {product.name}
        </p>

        {/* Price */}
        <div className="flex items-center gap-2 mb-1">
          <p className="text-sm font-bold" style={{ color: '#FF1493' }}>
            KES {product.price.toLocaleString()}
          </p>
          {product.originalPrice && (
            <p className="text-xs line-through" style={{ color: '#9CA3AF' }}>
              KES {product.originalPrice.toLocaleString()}
            </p>
          )}
        </div>

        {/* Vendor */}
        <div className="flex items-center gap-1 mb-1">
          <span className="text-2xs truncate" style={{ color: '#666666' }}>{product.vendor.name}</span>
          {product.vendor.verified && (
            <i className="ri-verified-badge-fill text-xs flex-shrink-0" style={{ color: '#0284C7' }}></i>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <i className="ri-star-fill text-xs" style={{ color: '#FFD700' }}></i>
          <span className="text-2xs font-semibold" style={{ color: '#1F2937' }}>{product.rating}</span>
          <span className="text-2xs" style={{ color: '#9CA3AF' }}>({product.reviews})</span>
        </div>
      </div>
    </div>
  );
};

export default VendorProductCard;
