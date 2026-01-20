import { useState } from 'react';

interface ShareKinsModalProps {
  post: any;
  onClose: () => void;
}

const ShareKinsModal = ({ post, onClose }: ShareKinsModalProps) => {
  const [selectedKins, setSelectedKins] = useState<string[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  const kins = [
    { id: '1', name: 'Michelle', avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=michelle&orientation=squarish' },
    { id: '2', name: 'George', avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20man%2C%20friendly%20expression%2C%20natural%20lighting%2C%20clean%20background&width=200&height=200&seq=george&orientation=squarish' },
    { id: '3', name: 'Nancy', avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20young%20african%20woman%2C%20natural%20expression%2C%20warm%20lighting%2C%20clean%20background&width=200&height=200&seq=nancy&orientation=squarish' },
    { id: '4', name: 'Kristie', avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20gentle%20expression%2C%20soft%20lighting%2C%20clean%20background&width=200&height=200&seq=kristie&orientation=squarish' },
    { id: '5', name: 'David', avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20man%2C%20confident%20smile%2C%20natural%20lighting%2C%20clean%20background&width=200&height=200&seq=david&orientation=squarish' },
    { id: '6', name: 'Grace', avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20warm%20smile%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=grace&orientation=squarish' }
  ];

  const handleKinSelect = (kinId: string) => {
    if (selectedKins.includes(kinId)) {
      setSelectedKins(selectedKins.filter(id => id !== kinId));
    } else {
      setSelectedKins([...selectedKins, kinId]);
    }
  };

  const handleShare = () => {
    if (selectedKins.length === 0) return;
    setShowSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-[60]"
        onClick={onClose}
      ></div>
      <div 
        className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-[60] p-4"
        style={{ maxHeight: '70vh', overflowY: 'auto' }}
      >
        <div className="flex justify-center mb-4">
          <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
        </div>
        
        <h3 className="text-lg font-bold mb-4" style={{ color: '#003F7F' }}>Share with Kins</h3>
        
        <div className="space-y-2 mb-4">
          {kins.map(kin => (
            <button
              key={kin.id}
              onClick={() => handleKinSelect(kin.id)}
              className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-98 transition-all"
              style={{ 
                backgroundColor: selectedKins.includes(kin.id) ? '#FFF0F8' : '#F9F9F9',
                border: selectedKins.includes(kin.id) ? '2px solid #FF1493' : 'none'
              }}
            >
              <img src={kin.avatar} alt={kin.name} className="w-12 h-12 rounded-full object-cover" />
              <span className="text-sm font-semibold flex-1 text-left" style={{ color: '#1F2937' }}>{kin.name}</span>
              {selectedKins.includes(kin.id) && (
                <i className="ri-checkbox-circle-fill text-xl" style={{ color: '#FF1493' }}></i>
              )}
            </button>
          ))}
        </div>

        <button
          onClick={handleShare}
          disabled={selectedKins.length === 0}
          className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ backgroundColor: '#FF1493' }}
        >
          Share ({selectedKins.length} selected)
        </button>

        {/* Success Message */}
        {showSuccess && (
          <div 
            className="fixed top-20 left-1/2 transform -translate-x-1/2 z-[70] px-6 py-3 rounded-full shadow-lg"
            style={{ backgroundColor: '#22C55E' }}
          >
            <p className="text-white text-sm font-semibold">Shared with Kins successfully!</p>
          </div>
        )}
      </div>
    </>
  );
};

export default ShareKinsModal;
