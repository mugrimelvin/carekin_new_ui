export const conversationsData = [
  {
    id: '1',
    name: 'Michelle',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=michelle&orientation=squarish',
    lastMessage: 'Thank you for your support! 💕',
    timestamp: '10m ago',
    unread: 2,
    mood: { emoji: '😊', status: 'Happy' },
    type: 'kin',
    kinDetails: {
      bio: 'Breast cancer survivor, mother of two, spreading hope and positivity',
      location: 'Nairobi, Kenya',
      healthJourney: 'Stage 2 breast cancer survivor (2 years in remission)',
      hobbies: ['Yoga', 'Reading', 'Gardening', 'Cooking'],
      mutualKins: 8,
      groups: ['Breast Cancer Warriors', 'Wellness Circle']
    }
  },
  {
    id: '2',
    name: 'George',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20man%2C%20friendly%20expression%2C%20natural%20lighting%2C%20clean%20background&width=200&height=200&seq=george&orientation=squarish',
    lastMessage: 'How are you feeling today?',
    timestamp: '3h ago',
    unread: 0,
    mood: { emoji: '🙏', status: 'Grateful' },
    type: 'kin',
    kinDetails: {
      bio: 'Supporting my wife through her cancer journey',
      location: 'Mombasa, Kenya',
      healthJourney: 'Caregiver for 3 years',
      hobbies: ['Photography', 'Hiking', 'Music'],
      mutualKins: 5,
      groups: ['Caregivers Support']
    }
  },
  {
    id: '3',
    name: 'Nancy',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20young%20african%20woman%2C%20natural%20expression%2C%20warm%20lighting%2C%20clean%20background&width=200&height=200&seq=nancy&orientation=squarish',
    lastMessage: 'See you at the support group!',
    timestamp: '5h ago',
    unread: 0,
    mood: { emoji: '😰', status: 'Anxious' },
    type: 'kin',
    kinDetails: {
      bio: 'Newly diagnosed, learning to navigate this journey',
      location: 'Kisumu, Kenya',
      healthJourney: 'Recently diagnosed with Stage 1 breast cancer',
      hobbies: ['Painting', 'Writing', 'Meditation'],
      mutualKins: 12,
      groups: ['Breast Cancer Warriors', 'Art Therapy Group']
    }
  },
  {
    id: 's1',
    name: 'Sarah Mwangi',
    avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=seller1&orientation=squarish',
    lastMessage: 'Of course! Saturday afternoon works for me',
    timestamp: '2h ago',
    unread: 0,
    type: 'kin',
    isSeller: true,
    sellerBadge: 'Seller',
    kinDetails: {
      bio: 'Community member selling medical equipment',
      location: 'Nairobi, Westlands',
      hobbies: ['Community service', 'Helping others'],
      mutualKins: 3,
      groups: 1
    }
  },
  {
    id: 'mod1',
    name: 'Dr. Grace Mwangi',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20doctor%2C%20warm%20smile%2C%20medical%20coat%2C%20confident%20expression&width=200&height=200&seq=drgrace&orientation=squarish',
    lastMessage: 'Welcome to the group! Feel free to share',
    timestamp: '1d ago',
    unread: 0,
    type: 'kin',
    isModerator: true,
    moderatorBadge: 'Moderator',
    kinDetails: {
      bio: 'Healthcare professional and community group moderator',
      location: 'Nairobi, Kenya',
      hobbies: ['Community health', 'Mentoring', 'Research'],
      mutualKins: 45,
      groups: 3
    }
  },
  {
    id: '4',
    name: 'Kristie',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20gentle%20expression%2C%20soft%20lighting%2C%20clean%20background&width=200&height=200&seq=kristie&orientation=squarish',
    lastMessage: 'Thanks for checking in on me',
    timestamp: '1d ago',
    unread: 0,
    mood: { emoji: '😢', status: 'Sad' },
    type: 'kin',
    kinDetails: {
      bio: 'Fighting every day, one step at a time',
      location: 'Nakuru, Kenya',
      healthJourney: 'Stage 3 breast cancer, undergoing treatment',
      hobbies: ['Knitting', 'Baking', 'Journaling'],
      mutualKins: 15,
      groups: ['Breast Cancer Warriors', 'Prayer Circle']
    }
  },
  // Group Chat Example - Small private chat between Kins
  {
    id: 'gc1',
    name: 'Weekend Picnic Planning',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=michelle&orientation=squarish',
    lastMessage: 'Michelle: I can bring the snacks!',
    timestamp: '30m ago',
    unread: 2,
    type: 'group',
    isGroupChat: true,
    groupChatMembers: [
      {
        name: 'Michelle',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=michelle&orientation=squarish'
      },
      {
        name: 'George',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20man%2C%20friendly%20expression%2C%20natural%20lighting%2C%20clean%20background&width=200&height=200&seq=george&orientation=squarish'
      },
      {
        name: 'Nancy',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20young%20african%20woman%2C%20natural%20expression%2C%20warm%20lighting%2C%20clean%20background&width=200&height=200&seq=nancy&orientation=squarish'
      },
      {
        name: 'Kristie',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20gentle%20expression%2C%20soft%20lighting%2C%20clean%20background&width=200&height=200&seq=kristie&orientation=squarish'
      }
    ]
  },
  // Support Group - Large community group
  {
    id: 'g1',
    name: 'Breast Cancer Warriors',
    avatar: 'https://readdy.ai/api/search-image?query=pink%20ribbon%20breast%20cancer%20awareness%20symbol%2C%20supportive%20community%20icon%2C%20soft%20pink%20background&width=200&height=200&seq=bcwarriors&orientation=squarish',
    lastMessage: 'Sarah: The new treatment is working well!',
    timestamp: '1h ago',
    unread: 5,
    isGroup: true,
    type: 'group',
    groupDetails: {
      description: 'A safe space for breast cancer patients and survivors to share experiences, support each other, and celebrate victories together.',
      members: 247,
      privacy: 'Private',
      location: 'Virtual (Monthly meetups in Nairobi)',
      rules: [
        'Respect everyone\'s journey and experiences',
        'No medical advice - always consult your healthcare provider',
        'Keep all discussions confidential',
        'Be supportive and kind',
        'No promotional content or spam'
      ],
      adminName: 'Dr. Grace Mwangi',
      adminAvatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20doctor%2C%20warm%20smile%2C%20medical%20coat%2C%20confident%20expression&width=200&height=200&seq=drgrace&orientation=squarish',
      adminGroups: 3
    }
  },
  // Support Group - Large community group
  {
    id: 'g2',
    name: 'Caregivers Support',
    avatar: 'https://readdy.ai/api/search-image?query=caring%20hands%20holding%20heart%20symbol%2C%20supportive%20community%20icon%2C%20warm%20colors%20background&width=200&height=200&seq=caregivers&orientation=squarish',
    lastMessage: 'George: Anyone have tips for managing stress?',
    timestamp: '4h ago',
    unread: 3,
    isGroup: true,
    type: 'group',
    groupDetails: {
      description: 'Support network for family members and friends caring for loved ones with cancer.',
      members: 156,
      privacy: 'Private',
      location: 'Virtual',
      rules: [
        'Share your challenges and victories',
        'Support fellow caregivers',
        'Respect privacy and confidentiality',
        'No judgment zone',
        'Take care of yourself too'
      ],
      adminName: 'James Omondi',
      adminAvatar: 'https://readdy.ai/api/search-image?query=professional%20african%20man%2C%20kind%20expression%2C%20casual%20attire%2C%20warm%20lighting&width=200&height=200&seq=jamesomondi&orientation=squarish',
      adminGroups: 2
    }
  }
];