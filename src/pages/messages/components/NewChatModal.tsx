import { memo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface NewChatModalProps {
  onClose: () => void;
}

const NewChatModal = memo(({ onClose }: NewChatModalProps) => {
  const navigate = useNavigate();
  const [showKinsList, setShowKinsList] = useState(false);
  const [showSpecialistsList, setShowSpecialistsList] = useState(false);
  const [showCreateGroup, setShowCreateGroup] = useState(false);

  const kins = [
    { id: '1', name: 'Michelle', avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=michelle&orientation=squarish' },
    { id: '2', name: 'George', avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20man%2C%20friendly%20expression%2C%20natural%20lighting%2C%20clean%20background&width=200&height=200&seq=george&orientation=squarish' },
    { id: '3', name: 'Nancy', avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20young%20african%20woman%2C%20natural%20expression%2C%20warm%20lighting%2C%20clean%20background&width=200&height=200&seq=nancy&orientation=squarish' },
    { id: '4', name: 'Kristie', avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20gentle%20expression%2C%20soft%20lighting%2C%20clean%20background&width=200&height=200&seq=kristie&orientation=squarish' }
  ];

  const specialists = [
    { id: 's1', name: 'Dr. Emily Wanjiru', specialty: 'Clinical Psychologist', avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20psychologist%20portrait%20warm%20friendly&width=200&height=200&seq=psych1&orientation=squarish', verified: true },
    { id: 's2', name: 'Dr. James Omondi', specialty: 'Nutritionist', avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20male%20nutritionist%20portrait%20confident%20friendly&width=200&height=200&seq=nutri1&orientation=squarish', verified: true },
    { id: 's3', name: 'Dr. Grace Muthoni', specialty: 'Physical Therapist', avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20therapist%20portrait%20warm%20caring&width=200&height=200&seq=physio1&orientation=squarish', verified: true },
    { id: 's4', name: 'Dr. Peter Kamau', specialty: 'Oncology Counselor', avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20male%20counselor%20portrait%20compassionate%20professional&width=200&height=200&seq=counsel1&orientation=squarish', verified: true }
  ];

  const [selectedKins, setSelectedKins] = useState<string[]>([]);

  const handleKinSelect = (kinId: string) => {
    if (selectedKins.includes(kinId)) {
      setSelectedKins(selectedKins.filter(id => id !== kinId));
    } else {
      setSelectedKins([...selectedKins, kinId]);
    }
  };

  const handleStartChat = (person: any, isSpecialist: boolean = false) => {
    onClose();
    navigate('/chat', {
      state: {
        conversation: {
          id: person.id,
          name: person.name,
          avatar: person.avatar,
          type: isSpecialist ? 'hcp' : 'kin',
          isHCP: isSpecialist
        },
        startNewConversation: true
      }
    });
  };

  const handleCreateGroupChat = () => {
    if (selectedKins.length < 2) return;
    
    const selectedKinsList = kins.filter(k => selectedKins.includes(k.id));
    onClose();
    navigate('/chat', {
      state: {
        conversation: {
          id: 'new_group_' + Date.now(),
          name: selectedKinsList.map(k => k.name).join(', '),
          avatar: selectedKinsList[0].avatar,
          isGroup: true,
          type: 'group',
          members: selectedKinsList
        },
        startNewConversation: true
      }
    });
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      ></div>
      
      {!showKinsList && !showSpecialistsList && !showCreateGroup && (
        <div
          className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-4"
        >
          <div className="flex justify-center mb-4">
            <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
          </div>
          <h2 className="text-lg font-bold mb-4" style={{ color: '#003F7F' }}>
            New Chat
          </h2>
          <div className="space-y-2 mb-4">
            <button
              onClick={() => setShowKinsList(true)}
              className="w-full bg-gray-50 rounded-xl p-3 cursor-pointer hover:bg-gray-100 active:scale-98 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#E6E6FA' }}>
                  <i className="ri-user-line text-xl" style={{ color: '#6B46C1' }}></i>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold mb-0.5" style={{ color: '#1F2937' }}>Chat with a Kin</p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>Start a conversation with someone in your network</p>
                </div>
              </div>
            </button>
            <button
              onClick={() => setShowSpecialistsList(true)}
              className="w-full bg-gray-50 rounded-xl p-3 cursor-pointer hover:bg-gray-100 active:scale-98 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#FFF0F8' }}>
                  <i className="ri-stethoscope-line text-xl" style={{ color: '#FF1493' }}></i>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold mb-0.5" style={{ color: '#1F2937' }}>Consult a Healthcare Provider</p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>Connect with verified medical professionals</p>
                </div>
              </div>
            </button>
            <button
              onClick={() => setShowCreateGroup(true)}
              className="w-full bg-gray-50 rounded-xl p-3 cursor-pointer hover:bg-gray-100 active:scale-98 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#D1FAE5' }}>
                  <i className="ri-group-line text-xl" style={{ color: '#059669' }}></i>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold mb-0.5" style={{ color: '#1F2937' }}>Group Chat</p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>Start a group chat with multiple people</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Kins List */}
      {showKinsList && (
        <div
          className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-4"
          style={{ maxHeight: '70vh', overflowY: 'auto' }}
        >
          <div className="flex justify-center mb-4">
            <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
          </div>
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setShowKinsList(false)}
              className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95"
            >
              <i className="ri-arrow-left-line text-xl" style={{ color: '#003F7F' }}></i>
            </button>
            <h2 className="text-lg font-bold" style={{ color: '#003F7F' }}>
              Select a Kin
            </h2>
            <div className="w-8"></div>
          </div>
          <div className="space-y-2">
            {kins.map(kin => (
              <button
                key={kin.id}
                onClick={() => handleStartChat(kin)}
                className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-98 transition-all"
                style={{ backgroundColor: '#F9F9F9' }}
              >
                <img src={kin.avatar} alt={kin.name} className="w-12 h-12 rounded-full object-cover" />
                <span className="text-sm font-semibold" style={{ color: '#1F2937' }}>{kin.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Specialists List */}
      {showSpecialistsList && (
        <div
          className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-4"
          style={{ maxHeight: '70vh', overflowY: 'auto' }}
        >
          <div className="flex justify-center mb-4">
            <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
          </div>
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setShowSpecialistsList(false)}
              className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95"
            >
              <i className="ri-arrow-left-line text-xl" style={{ color: '#003F7F' }}></i>
            </button>
            <h2 className="text-lg font-bold" style={{ color: '#003F7F' }}>
              Select a Specialist
            </h2>
            <div className="w-8"></div>
          </div>
          <div className="space-y-2">
            {specialists.map(specialist => (
              <button
                key={specialist.id}
                onClick={() => handleStartChat(specialist, true)}
                className="w-full flex items-center justify-between gap-3 p-3 rounded-xl cursor-pointer active:scale-98 transition-all"
                style={{ backgroundColor: '#F9F9F9' }}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <img src={specialist.avatar} alt={specialist.name} className="w-12 h-12 rounded-full object-cover flex-shrink-0" />
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: '#1F2937' }}>{specialist.name}</p>
                    <p className="text-xs truncate" style={{ color: '#9CA3AF' }}>{specialist.specialty}</p>
                  </div>
                </div>
                {specialist.verified && (
                  <span 
                    className="px-3 py-1 rounded-full text-xs font-medium flex-shrink-0"
                    style={{ backgroundColor: '#DBEAFE', color: '#1E40AF' }}
                  >
                    Verified
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Create Group */}
      {showCreateGroup && (
        <div
          className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-4"
          style={{ maxHeight: '70vh', overflowY: 'auto' }}
        >
          <div className="flex justify-center mb-4">
            <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
          </div>
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setShowCreateGroup(false)}
              className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95"
            >
              <i className="ri-arrow-left-line text-xl" style={{ color: '#003F7F' }}></i>
            </button>
            <h2 className="text-lg font-bold" style={{ color: '#003F7F' }}>
              Group Chat
            </h2>
            <div className="w-8"></div>
          </div>
          <p className="text-sm mb-4" style={{ color: '#666666' }}>Select 2 or more Kins to create a group chat</p>
          <div className="space-y-2 mb-4">
            {kins.map(kin => (
              <button
                key={kin.id}
                onClick={() => handleKinSelect(kin.id)}
                className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-98 transition-all"
                style={{ 
                  backgroundColor: selectedKins.includes(kin.id) ? '#E0F2FE' : '#F9F9F9',
                  border: selectedKins.includes(kin.id) ? '2px solid #003F7F' : 'none'
                }}
              >
                <img src={kin.avatar} alt={kin.name} className="w-12 h-12 rounded-full object-cover" />
                <span className="text-sm font-semibold flex-1 text-left" style={{ color: '#1F2937' }}>{kin.name}</span>
                {selectedKins.includes(kin.id) && (
                  <i className="ri-checkbox-circle-fill text-xl" style={{ color: '#003F7F' }}></i>
                )}
              </button>
            ))}
          </div>
          <button
            onClick={handleCreateGroupChat}
            disabled={selectedKins.length < 2}
            className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: '#003F7F' }}
          >
            Create Group ({selectedKins.length} selected)
          </button>
        </div>
      )}
    </>
  );
});

NewChatModal.displayName = 'NewChatModal';

export default NewChatModal;
