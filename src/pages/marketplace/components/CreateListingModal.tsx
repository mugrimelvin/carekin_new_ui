import { useState } from 'react';
import CustomSelect from '../../../components/base/CustomSelect';

interface CreateListingModalProps {
  onClose: () => void;
}

const CreateListingModal = ({ onClose }: CreateListingModalProps) => {
  const [step, setStep] = useState(1);
  const [images, setImages] = useState<string[]>([]);
  const [isDonating, setIsDonating] = useState(false);
  const [category, setCategory] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    condition: '',
    quantity: '',
    unit: '',
    price: '',
    description: '',
    location: ''
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && images.length < 4) {
      const newImages = Array.from(files).slice(0, 4 - images.length).map(file => 
        URL.createObjectURL(file)
      );
      setImages([...images, ...newImages]);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const getConditionOptions = () => {
    if (category === 'Edible') {
      return ['Fresh', 'Fried', 'Dried', 'Boiled'];
    }
    return ['New', 'Like New', 'Good', 'Fair'];
  };

  const handleSubmit = () => {
    // Show success toast
    const toast = document.createElement('div');
    toast.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-lg text-sm font-semibold text-white z-[100]';
    toast.style.backgroundColor = '#22C55E';
    toast.textContent = 'Listing created successfully!';
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 200ms';
      setTimeout(() => document.body.removeChild(toast), 200);
    }, 2000);
    
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end" onClick={onClose}>
      <div 
        className="bg-white rounded-t-3xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 px-4 py-3 border-b" style={{ borderColor: '#E0E0E0' }}>
          <div className="flex items-center justify-between mb-3">
            <button 
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
            >
              <i className="ri-close-line text-xl" style={{ color: '#666666' }}></i>
            </button>
            <h2 className="text-base font-bold" style={{ color: '#003F7F' }}>Create Listing</h2>
            <div className="w-8"></div>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3].map(s => (
              <div key={s} className="flex items-center">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold"
                  style={{ 
                    backgroundColor: s <= step ? '#003F7F' : '#E0E0E0',
                    color: s <= step ? '#FFFFFF' : '#9CA3AF'
                  }}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div 
                    className="w-8 h-0.5 mx-1"
                    style={{ backgroundColor: s < step ? '#003F7F' : '#E0E0E0' }}
                  ></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="px-4 py-4">
          {/* Step 1: Photos */}
          {step === 1 && (
            <div>
              <h3 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Add Photos (up to 4)</h3>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {images.map((img, index) => (
                  <div key={index} className="relative aspect-square">
                    <img src={img} alt="" className="w-full h-full object-cover rounded-xl" />
                    <button 
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
                    >
                      <i className="ri-close-line text-sm text-white"></i>
                    </button>
                  </div>
                ))}
                {images.length < 4 && (
                  <label className="aspect-square rounded-xl flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-transform" style={{ backgroundColor: '#F5F5F5' }}>
                    <i className="ri-camera-line text-2xl mb-1" style={{ color: '#9CA3AF' }}></i>
                    <span className="text-xs" style={{ color: '#9CA3AF' }}>Add Photo</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      multiple 
                      className="hidden" 
                      onChange={handleImageUpload}
                    />
                  </label>
                )}
              </div>
              <button 
                onClick={() => setStep(2)}
                disabled={images.length === 0}
                className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform disabled:opacity-50 whitespace-nowrap"
                style={{ backgroundColor: '#003F7F' }}
              >
                Next
              </button>
            </div>
          )}

          {/* Step 2: Details */}
          {step === 2 && (
            <div className="space-y-3">
              <div>
                <label className="text-sm font-semibold mb-1 block" style={{ color: '#003F7F' }}>Title</label>
                <input 
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-3 py-2.5 rounded-xl text-sm border"
                  style={{ borderColor: '#E0E0E0' }}
                  placeholder="What are you selling?"
                />
              </div>

              <div>
                <CustomSelect
                  label="Category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">Select category</option>
                  <option value="Medical">Medical</option>
                  <option value="Wellness">Wellness</option>
                  <option value="Essentials">Essentials</option>
                  <option value="Handmade">Handmade</option>
                  <option value="Edible">Edible</option>
                </CustomSelect>
              </div>

              {category && (
                <div>
                  <CustomSelect
                    label="Condition"
                    value={formData.condition}
                    onChange={(e) => setFormData({...formData, condition: e.target.value})}
                  >
                    <option value="">Select condition</option>
                    {getConditionOptions().map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </CustomSelect>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-sm font-semibold mb-1 block" style={{ color: '#003F7F' }}>Quantity</label>
                  <input 
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                    className="w-full px-3 py-2.5 rounded-xl text-sm border"
                    style={{ borderColor: '#E0E0E0' }}
                    placeholder="1"
                  />
                </div>
                <div>
                  <CustomSelect
                    label="Unit"
                    value={formData.unit}
                    onChange={(e) => setFormData({...formData, unit: e.target.value})}
                  >
                    <option value="">Select</option>
                    <option value="piece">Piece</option>
                    <option value="kg">Kg</option>
                    <option value="liter">Liter</option>
                    <option value="pack">Pack</option>
                  </CustomSelect>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl" style={{ backgroundColor: '#FFF0F8' }}>
                <span className="text-sm font-semibold" style={{ color: '#003F7F' }}>Donating this item</span>
                <button 
                  onClick={() => setIsDonating(!isDonating)}
                  className="w-12 h-6 rounded-full relative cursor-pointer transition-all"
                  style={{ backgroundColor: isDonating ? '#FF1493' : '#E0E0E0' }}
                >
                  <div 
                    className="w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all"
                    style={{ left: isDonating ? '26px' : '2px' }}
                  ></div>
                </button>
              </div>

              {!isDonating && (
                <div>
                  <label className="text-sm font-semibold mb-1 block" style={{ color: '#003F7F' }}>Price (KES)</label>
                  <input 
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    className="w-full px-3 py-2.5 rounded-xl text-sm border"
                    style={{ borderColor: '#E0E0E0' }}
                    placeholder="0"
                  />
                </div>
              )}

              <div>
                <label className="text-sm font-semibold mb-1 block" style={{ color: '#003F7F' }}>Description</label>
                <textarea 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-3 py-2.5 rounded-xl text-sm border resize-none"
                  style={{ borderColor: '#E0E0E0' }}
                  rows={4}
                  maxLength={300}
                  placeholder="Describe your item..."
                />
                <p className="text-xs text-right mt-1" style={{ color: '#9CA3AF' }}>
                  {formData.description.length}/300
                </p>
              </div>

              <div>
                <label className="text-sm font-semibold mb-1 block" style={{ color: '#003F7F' }}>Location</label>
                <input 
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="w-full px-3 py-2.5 rounded-xl text-sm border"
                  style={{ borderColor: '#E0E0E0' }}
                  placeholder="City, Area"
                />
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                  style={{ border: '1px solid #E0E0E0', color: '#666666' }}
                >
                  Back
                </button>
                <button 
                  onClick={() => setStep(3)}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                  style={{ backgroundColor: '#003F7F' }}
                >
                  Preview
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Preview */}
          {step === 3 && (
            <div>
              <h3 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Preview Your Listing</h3>
              
              <div className="bg-white rounded-xl mb-4" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
                <img src={images[0]} alt="" className="w-full aspect-square object-cover rounded-t-xl" />
                <div className="p-3">
                  <h4 className="text-sm font-bold mb-1" style={{ color: '#1F2937' }}>{formData.title}</h4>
                  {isDonating ? (
                    <div 
                      className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold mb-1"
                      style={{ backgroundColor: '#FFD700', color: '#FFFFFF' }}
                    >
                      Donating
                    </div>
                  ) : (
                    <p className="text-sm font-bold mb-1" style={{ color: '#FF1493' }}>
                      KES {formData.price}
                    </p>
                  )}
                  <p className="text-xs mb-1" style={{ color: '#666666' }}>{formData.description}</p>
                  <div className="flex items-center gap-1">
                    <i className="ri-map-pin-line text-xs" style={{ color: '#9CA3AF' }}></i>
                    <span className="text-xs" style={{ color: '#666666' }}>{formData.location}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => setStep(2)}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                  style={{ border: '1px solid #E0E0E0', color: '#666666' }}
                >
                  Back
                </button>
                <button 
                  onClick={handleSubmit}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                  style={{ backgroundColor: '#FF1493' }}
                >
                  List for Free
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateListingModal;