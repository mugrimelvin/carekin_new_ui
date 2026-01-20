import { useState } from 'react';

interface EditPhotosModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPhotos: string[];
  onSave: (newPhotos: string[]) => void;
}

export default function EditPhotosModal({ isOpen, onClose, currentPhotos, onSave }: EditPhotosModalProps) {
  const [photos, setPhotos] = useState<string[]>(currentPhotos);

  if (!isOpen) return null;

  const handleAddPhoto = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.multiple = true;
    input.onchange = (e) => {
      const files = (e.target as HTMLInputElement).files;
      if (files) {
        const newPhotos = Array.from(files).map(file => URL.createObjectURL(file));
        setPhotos([...photos, ...newPhotos]);
      }
    };
    input.click();
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    onSave(photos);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-100 sticky top-0 bg-white">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">Edit Photos</h3>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600">
              <i className="ri-close-line text-xl"></i>
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            {photos.map((photo, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
                <img src={photo} alt={`Product ${index + 1}`} className="w-full h-full object-cover" />
                <button
                  onClick={() => handleRemovePhoto(index)}
                  className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-red-500 text-white rounded-full hover:bg-red-600"
                >
                  <i className="ri-close-line text-lg"></i>
                </button>
              </div>
            ))}
            
            <button
              onClick={handleAddPhoto}
              className="aspect-square rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-2 hover:border-teal-500 hover:bg-teal-50 transition-colors cursor-pointer"
            >
              <i className="ri-add-line text-3xl text-gray-400"></i>
              <span className="text-sm text-gray-500">Add Photo</span>
            </button>
          </div>
          
          <p className="text-sm text-gray-500">
            <i className="ri-information-line mr-1"></i>
            You can add up to 10 photos. First photo will be the main image.
          </p>
        </div>

        <div className="p-6 border-t border-gray-100 flex gap-3 sticky bottom-0 bg-white">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-6 py-3 bg-teal-500 text-white rounded-xl font-medium hover:bg-teal-600 whitespace-nowrap"
          >
            Save Photos
          </button>
        </div>
      </div>
    </div>
  );
}
