import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CustomSelect from '../../components/base/CustomSelect';

const MarketplaceCreateListingPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    condition: '',
    price: '',
    unit: '',
    description: '',
    isDonating: false
  });
  const [images, setImages] = useState<string[]>([]);
  const [showDonatingConfirm, setShowDonatingConfirm] = useState(false);

  const categories = ['Medical Equipment', 'Supplements', 'Mobility Aids', 'Personal Care', 'Books & Resources', 'Other'];
  const conditions = ['New', 'Like New', 'Good', 'Fair'];
  const units = ['piece', 'box', 'bottle', 'pack', 'set'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map(file => URL.createObjectURL(file));
      setImages([...images, ...newImages].slice(0, 5));
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleDonatingToggle = () => {
    if (!formData.isDonating) {
      setShowDonatingConfirm(true);
    } else {
      setFormData({ ...formData, isDonating: false });
    }
  };

  const confirmDonating = () => {
    setFormData({ ...formData, isDonating: true, price: '0' });
    setShowDonatingConfirm(false);
  };

  const handleSubmit = () => {
    navigate('/marketplace');
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div 
        className="fixed top-0 left-0 right-0 bg-white z-50 px-4 py-2.5 flex items-center justify-between"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
      >
        <button 
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        >
          <i className="ri-arrow-left-line text-lg" style={{ color: '#003F7F' }}></i>
        </button>
        <h1 className="text-base font-bold" style={{ color: '#003F7F' }}>Create Listing</h1>
        <div className="w-9"></div>
      </div>

      <div className="pt-14 px-4">
        {/* Image Upload */}
        <div className="mb-4">
          <label className="text-sm font-semibold mb-2 block" style={{ color: '#003F7F' }}>
            Photos (Max 5)
          </label>
          <div className="grid grid-cols-5 gap-2">
            {images.map((img, index) => (
              <div key={index} className="relative aspect-square">
                <img src={img} alt="" className="w-full h-full object-cover rounded-lg" />
                <button
                  onClick={() => removeImage(index)}
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center cursor-pointer"
                  style={{ backgroundColor: '#FF1493' }}
                >
                  <i className="ri-close-line text-xs text-white"></i>
                </button>
              </div>
            ))}
            {images.length < 5 && (
              <label className="aspect-square border-2 border-dashed rounded-lg flex items-center justify-center cursor-pointer" style={{ borderColor: '#E0E0E0' }}>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <i className="ri-add-line text-2xl" style={{ color: '#9CA3AF' }}></i>
              </label>
            )}
          </div>
        </div>

        {/* Title */}
        <div className="mb-4">
          <label className="text-sm font-semibold mb-2 block" style={{ color: '#003F7F' }}>
            Title
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Wheelchair - Barely Used"
            className="w-full px-3 py-2.5 rounded-xl text-sm border"
            style={{ borderColor: '#E0E0E0', color: '#1F2937' }}
          />
        </div>

        {/* Category */}
        <div className="mb-4">
          <label className="text-sm font-semibold mb-2 block" style={{ color: '#003F7F' }}>
            Category
          </label>
          <CustomSelect
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select category</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </CustomSelect>
        </div>

        {/* Condition */}
        <div className="mb-4">
          <label className="text-sm font-semibold mb-2 block" style={{ color: '#003F7F' }}>
            Condition
          </label>
          <CustomSelect
            name="condition"
            value={formData.condition}
            onChange={handleChange}
          >
            <option value="">Select condition</option>
            {conditions.map(cond => (
              <option key={cond} value={cond}>{cond}</option>
            ))}
          </CustomSelect>
        </div>

        {/* Price & Unit */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="text-sm font-semibold mb-2 block" style={{ color: '#003F7F' }}>
              Price (KES)
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0"
              disabled={formData.isDonating}
              className="w-full px-3 py-2.5 rounded-xl text-sm border disabled:bg-gray-100"
              style={{ borderColor: '#E0E0E0', color: '#1F2937' }}
            />
          </div>
          <div>
            <label className="text-sm font-semibold mb-2 block" style={{ color: '#003F7F' }}>
              Unit
            </label>
            <CustomSelect
              name="unit"
              value={formData.unit}
              onChange={handleChange}
            >
              <option value="">Select unit</option>
              {units.map(unit => (
                <option key={unit} value={unit}>{unit}</option>
              ))}
            </CustomSelect>
          </div>
        </div>

        {/* Donating Toggle */}
        <div className="mb-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.isDonating}
              onChange={handleDonatingToggle}
              className="w-4 h-4 rounded cursor-pointer"
              style={{ accentColor: '#FF1493' }}
            />
            <span className="text-sm font-medium" style={{ color: '#1F2937' }}>
              I'm donating this item (Free)
            </span>
          </label>
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="text-sm font-semibold mb-2 block" style={{ color: '#003F7F' }}>
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your item..."
            rows={4}
            className="w-full px-3 py-2.5 rounded-xl text-sm border resize-none"
            style={{ borderColor: '#E0E0E0', color: '#1F2937' }}
          />
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
          style={{ backgroundColor: '#FF1493' }}
        >
          Create Listing
        </button>
      </div>

      {/* Donating Confirmation Modal */}
      {showDonatingConfirm && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowDonatingConfirm(false)}
          ></div>
          <div 
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-5 z-50 w-11/12 max-w-sm"
          >
            <div className="text-center mb-4">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                style={{ backgroundColor: '#FFF0F8' }}
              >
                <i className="ri-heart-line text-2xl" style={{ color: '#FF1493' }}></i>
              </div>
              <h3 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>
                Donate This Item?
              </h3>
              <p className="text-sm" style={{ color: '#666666' }}>
                This item will be listed as free for community members in need.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowDonatingConfirm(false)}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold cursor-pointer active:scale-95 transition-transform"
                style={{ border: '1px solid #E0E0E0', color: '#666666' }}
              >
                Cancel
              </button>
              <button
                onClick={confirmDonating}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform"
                style={{ backgroundColor: '#FF1493' }}
              >
                Confirm
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MarketplaceCreateListingPage;
