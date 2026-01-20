import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import KinProfileModal from '../messages/components/KinProfileModal';
import AddKinModal from '../home/components/AddKinModal';
import CustomConfirm from '../../components/base/CustomConfirm';
import Toast from '../../components/base/Toast';

const DiscoverMutualKinsPage = () => {
  const navigate = useNavigate();
  const [kinRequests, setKinRequests] = useState<{ [key: string]: 'none' | 'pending' }>({});
  const [showKinProfileModal, setShowKinProfileModal] = useState(false);
  const [selectedKinProfile, setSelectedKinProfile] = useState<any>(null);
  const [showAddKinModal, setShowAddKinModal] = useState(false);
  const [selectedKinForAdd, setSelectedKinForAdd] = useState<any>(null);
  const [showWithdrawConfirm, setShowWithdrawConfirm] = useState<any>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const mutualKins = [
    { 
      id: 4, 
      name: 'Peter Kariuki', 
      connection: '15 mutual kins',
      image: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20with%20warm%20smile%2C%20professional%20photo%2C%20clean%20background&width=200&height=200&seq=kin4x&orientation=squarish',
      bio: 'Cancer survivor sharing my journey and supporting others.',
      location: 'Nairobi, Kenya',
      status: 'In remission'
    },
    { 
      id: 5, 
      name: 'Faith Njeri', 
      connection: '22 mutual kins',
      image: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20with%20bright%20smile%2C%20professional%20photo%2C%20clean%20background&width=200&height=200&seq=kin5x&orientation=squarish',
      bio: 'Mental health advocate and wellness enthusiast.',
      location: 'Mombasa, Kenya',
      status: 'Wellness journey'
    },
    { 
      id: 6, 
      name: 'David Mutua', 
      connection: '10 mutual kins',
      image: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20with%20friendly%20expression%2C%20professional%20photo%2C%20clean%20background&width=200&height=200&seq=kin6x&orientation=squarish',
      bio: 'Caregiver supporting my loved ones through their health journey.',
      location: 'Kisumu, Kenya',
      status: 'Caregiver'
    },
    { 
      id: 7, 
      name: 'Lucy Akinyi', 
      connection: '18 mutual kins',
      image: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20with%20gentle%20smile%2C%20professional%20photo%2C%20clean%20background&width=200&height=200&seq=kin7x&orientation=squarish',
      bio: 'Diabetes warrior and nutrition advocate.',
      location: 'Nakuru, Kenya',
      status: 'Managing diabetes'
    },
    { 
      id: 8, 
      name: 'James Otieno', 
      connection: '8 mutual kins',
      image: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20with%20confident%20smile%2C%20professional%20photo%2C%20clean%20background&width=200&height=200&seq=kin8x&orientation=squarish',
      bio: 'Fitness enthusiast recovering from surgery.',
      location: 'Eldoret, Kenya',
      status: 'In recovery'
    },
    { 
      id: 9, 
      name: 'Anne Wambui', 
      connection: '12 mutual kins',
      image: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20with%20friendly%20smile%2C%20professional%20photo%2C%20clean%20background&width=200&height=200&seq=kin9x&orientation=squarish',
      bio: 'Chronic illness warrior and community supporter.',
      location: 'Thika, Kenya',
      status: 'Living with chronic illness'
    }
  ];

  const handleKinRequest = (kin: any) => {
    if (kinRequests[kin.name] === 'pending') {
      setShowWithdrawConfirm(kin);
    } else {
      setSelectedKinForAdd(kin);
      setShowAddKinModal(true);
    }
  };

  const handleAddKinSubmit = (reason: string) => {
    if (selectedKinForAdd) {
      setKinRequests(prev => ({ ...prev, [selectedKinForAdd.name]: 'pending' }));
      setToastMessage(`Kin request sent to ${selectedKinForAdd.name}`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
    setShowAddKinModal(false);
    setSelectedKinForAdd(null);
  };

  const confirmWithdraw = () => {
    if (showWithdrawConfirm) {
      setKinRequests(prev => ({ ...prev, [showWithdrawConfirm.name]: 'none' }));
      setToastMessage('Request withdrawn');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
    setShowWithdrawConfirm(null);
  };

  const handleViewKinProfile = (kin: any) => {
    setSelectedKinProfile({
      name: kin.name,
      avatar: kin.image,
      bio: kin.bio,
      location: kin.location,
      healthJourney: {
        yearDiagnosed: '2020',
        currentStatus: kin.status
      },
      hobbies: ['Reading', 'Yoga', 'Cooking', 'Gardening'],
      mutualKins: parseInt(kin.connection.split(' ')[0]),
      groups: 3
    });
    setShowKinProfileModal(true);
  };

  return (
    <div className="min-h-screen bg-white">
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
        <h1 className="text-base font-bold" style={{ color: '#003F7F' }}>Discover Mutual Kins</h1>
        <div className="w-9"></div>
      </div>

      {/* Content */}
      <div className="pt-14 px-4 pb-4">
        <p className="text-sm mb-4" style={{ color: '#666666' }}>
          Connect with people who share mutual connections with you
        </p>

        <div className="space-y-2">
          {mutualKins.map((kin) => (
            <div 
              key={kin.id} 
              className="flex items-center gap-3 p-3 rounded-xl"
              style={{ border: '1px solid #F0F0F0' }}
            >
              <img 
                src={kin.image} 
                alt={kin.name}
                className="w-12 h-12 rounded-full object-cover cursor-pointer"
                onClick={() => handleViewKinProfile(kin)}
              />
              <div className="flex-1 min-w-0">
                <p 
                  className="text-sm font-semibold truncate cursor-pointer" 
                  style={{ color: '#1F2937' }}
                  onClick={() => handleViewKinProfile(kin)}
                >
                  {kin.name}
                </p>
                <p className="text-xs truncate" style={{ color: '#9CA3AF' }}>{kin.connection}</p>
              </div>
              <button 
                onClick={() => handleKinRequest(kin)}
                className="px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                style={{ 
                  backgroundColor: kinRequests[kin.name] === 'pending' ? '#F3F4F6' : '#FFF0F8',
                  color: kinRequests[kin.name] === 'pending' ? '#9CA3AF' : '#FF1493'
                }}
              >
                {kinRequests[kin.name] === 'pending' ? 'Pending' : 'Add Kin'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Kin Profile Modal */}
      {showKinProfileModal && selectedKinProfile && (
        <KinProfileModal
          kin={selectedKinProfile}
          onClose={() => setShowKinProfileModal(false)}
        />
      )}

      {/* Add Kin Modal */}
      {showAddKinModal && selectedKinForAdd && (
        <AddKinModal
          onClose={() => {
            setShowAddKinModal(false);
            setSelectedKinForAdd(null);
          }}
          onSubmit={handleAddKinSubmit}
          kinName={selectedKinForAdd.name}
        />
      )}

      {/* Withdraw Confirmation */}
      {showWithdrawConfirm && (
        <CustomConfirm
          isOpen={true}
          onClose={() => setShowWithdrawConfirm(null)}
          onConfirm={confirmWithdraw}
          title="Withdraw Request?"
          message={`Are you sure you want to withdraw your kin request to ${showWithdrawConfirm.name}?`}
          confirmText="Withdraw"
          cancelText="Cancel"
          type="warning"
        />
      )}

      {/* Toast */}
      {showToast && (
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
};

export default DiscoverMutualKinsPage;
