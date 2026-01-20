
interface CommunityProductCardProps {
  product: {
    id: number;
    name: string;
    price?: number;
    isDonating: boolean;
    condition: string;
    location: string;
    image: string;
    seller: {
      name: string;
      avatar: string;
    };
  };
  onProductClick: (id: number) => void;
}

const CommunityProductCard = ({ product, onProductClick }: CommunityProductCardProps) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    target.src = 'https://via.placeholder.com/150x150?text=No+Image';
  };

  const formatPrice = (price?: number) => {
    if (price === undefined || price === null) return 'Price not available';
    return `KES ${price.toLocaleString()}`;
  };

  return (
    <div 
      onClick={() => onProductClick(product.id)}
      className="bg-white rounded-xl cursor-pointer active:scale-95 transition-transform"
      style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}
    >
      {/* Image */}
      <div className="relative aspect-square">
        <img 
          src={product.image || 'https://via.placeholder.com/150x150?text=No+Image'} 
          alt={product.name || 'Product'}
          className="w-full h-full object-cover rounded-t-xl"
          onError={handleImageError}
        />
        {/* Condition Badge */}
        <div 
          className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-medium"
          style={{ 
            backgroundColor: product.condition === 'New' ? '#DCFCE7' : '#FEF3C7',
            color: product.condition === 'New' ? '#16A34A' : '#CA8A04'
          }}
        >
          {product.condition || 'Unknown'}
        </div>
      </div>

      {/* Info */}
      <div className="p-2">
        <p className="text-xs font-semibold mb-1 line-clamp-2" style={{ color: '#003F7F' }}>{product.name}</p>
        {product.isDonating ? (
          <p className="text-sm font-bold" style={{ color: '#FFD700' }}>Donating</p>
        ) : (
          <p className="text-sm font-bold" style={{ color: '#FF1493' }}>KES {product.price.toLocaleString()}</p>
        )}
      </div>
    </div>
  );
};

export default CommunityProductCard;
