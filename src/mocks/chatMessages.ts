export const chatMessagesData: Record<string, any[]> = {
  // Michelle - Kin conversation
  '1': [
    {
      id: 'm1',
      sender: 'Michelle',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=michelle&orientation=squarish',
      text: 'Good morning! How did you sleep?',
      timestamp: '8:00 AM',
      isMe: false,
      sentAt: Date.now() - 7200000,
      timeline: 'Today'
    },
    {
      id: 'm2',
      sender: 'You',
      text: 'Morning! Slept well, thank you for asking 😊',
      timestamp: '8:05 AM',
      isMe: true,
      sentAt: Date.now() - 7100000,
      deliveryStatus: 'seen',
      timeline: 'Today'
    },
    {
      id: 'm3',
      sender: 'Michelle',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=michelle&orientation=squarish',
      text: 'That\'s great! How are you feeling today?',
      timestamp: '8:10 AM',
      isMe: false,
      sentAt: Date.now() - 7000000,
      timeline: 'Today'
    },
    {
      id: 'm4',
      sender: 'You',
      text: 'Much better actually. The new medication is helping',
      timestamp: '8:15 AM',
      isMe: true,
      sentAt: Date.now() - 6900000,
      deliveryStatus: 'seen',
      timeline: 'Today'
    },
    {
      id: 'm5',
      sender: 'Michelle',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=michelle&orientation=squarish',
      text: 'I\'m so happy to hear that! 💕',
      timestamp: '8:20 AM',
      isMe: false,
      sentAt: Date.now() - 6800000,
      reactions: [
        { userId: 'user1', emoji: '❤️', userName: 'You' }
      ],
      timeline: 'Today'
    },
    {
      id: 'm6',
      sender: 'You',
      text: 'Hey! How did your appointment go?',
      timestamp: '2:30 PM',
      isMe: true,
      sentAt: Date.now() - 3600000,
      deliveryStatus: 'seen',
      timeline: 'Today'
    },
    {
      id: 'm7',
      sender: 'Michelle',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=michelle&orientation=squarish',
      text: 'It went well! Doctor said everything looks good.',
      timestamp: '2:35 PM',
      isMe: false,
      sentAt: Date.now() - 3300000,
      timeline: 'Today'
    },
    {
      id: 'm8',
      sender: 'You',
      text: 'That\'s wonderful news! I\'m so relieved 🙏',
      timestamp: '2:36 PM',
      isMe: true,
      sentAt: Date.now() - 3200000,
      deliveryStatus: 'seen',
      timeline: 'Today'
    },
    {
      id: 'm9',
      sender: 'Michelle',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=michelle&orientation=squarish',
      text: 'Thank you for your support! 💕',
      timestamp: '2:40 PM',
      isMe: false,
      sentAt: Date.now() - 1800000,
      reactions: [
        { userId: 'user1', emoji: '❤️', userName: 'You' },
        { userId: 'user2', emoji: '🙏', userName: 'George' }
      ],
      timeline: 'Today'
    },
    {
      id: 'm10',
      sender: 'You',
      text: 'Always here for you! Want to grab coffee this weekend?',
      timestamp: '2:45 PM',
      isMe: true,
      sentAt: Date.now() - 1500000,
      deliveryStatus: 'seen',
      replyTo: {
        id: 'm9',
        sender: 'Michelle',
        text: 'Thank you for your support! 💕'
      },
      timeline: 'Today'
    },
    {
      id: 'm11',
      sender: 'Michelle',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=michelle&orientation=squarish',
      text: 'I\'d love that! Saturday afternoon?',
      timestamp: '2:50 PM',
      isMe: false,
      sentAt: Date.now() - 1200000,
      timeline: 'Today'
    },
    {
      id: 'm12',
      sender: 'You',
      text: 'Perfect! See you then 😊',
      timestamp: '2:52 PM',
      isMe: true,
      sentAt: Date.now() - 1000000,
      deliveryStatus: 'delivered',
      timeline: 'Today'
    }
  ],

  // George - Kin conversation
  '2': [
    {
      id: 'g1',
      sender: 'George',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20man%2C%20friendly%20expression%2C%20natural%20lighting%2C%20clean%20background&width=200&height=200&seq=george&orientation=squarish',
      text: 'Hi there! Hope you\'re doing well',
      timestamp: '9:00 AM',
      isMe: false,
      sentAt: Date.now() - 21600000,
      timeline: 'Yesterday'
    },
    {
      id: 'g2',
      sender: 'You',
      text: 'Hi George! Doing okay, thanks for checking in',
      timestamp: '9:30 AM',
      isMe: true,
      sentAt: Date.now() - 20400000,
      deliveryStatus: 'seen',
      timeline: 'Yesterday'
    },
    {
      id: 'g3',
      sender: 'George',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20man%2C%20friendly%20expression%2C%20natural%20lighting%2C%20clean%20background&width=200&height=200&seq=george&orientation=squarish',
      text: 'How are you feeling today?',
      timestamp: '3:00 PM',
      isMe: false,
      sentAt: Date.now() - 10800000,
      timeline: 'Today'
    },
    {
      id: 'g4',
      sender: 'You',
      text: 'Much better! The fatigue is finally easing up',
      timestamp: '3:15 PM',
      isMe: true,
      sentAt: Date.now() - 10200000,
      deliveryStatus: 'seen',
      timeline: 'Today'
    },
    {
      id: 'g5',
      sender: 'George',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20man%2C%20friendly%20expression%2C%20natural%20lighting%2C%20clean%20background&width=200&height=200&seq=george&orientation=squarish',
      text: 'That\'s great to hear! Remember to take it easy',
      timestamp: '3:20 PM',
      isMe: false,
      sentAt: Date.now() - 9900000,
      reactions: [
        { userId: 'user1', emoji: '🙏', userName: 'You' }
      ],
      timeline: 'Today'
    },
    {
      id: 'g6',
      sender: 'You',
      text: 'I will, thank you! How\'s your wife doing?',
      timestamp: '3:25 PM',
      isMe: true,
      sentAt: Date.now() - 9600000,
      deliveryStatus: 'seen',
      timeline: 'Today'
    },
    {
      id: 'g7',
      sender: 'George',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20man%2C%20friendly%20expression%2C%20natural%20lighting%2C%20clean%20background&width=200&height=200&seq=george&orientation=squarish',
      text: 'She\'s doing well! Her spirits are high',
      timestamp: '3:30 PM',
      isMe: false,
      sentAt: Date.now() - 9300000,
      timeline: 'Today'
    }
  ],

  // Nancy - Kin conversation
  '3': [
    {
      id: 'n1',
      sender: 'Nancy',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20young%20african%20woman%2C%20natural%20expression%2C%20warm%20lighting%2C%20clean%20background&width=200&height=200&seq=nancy&orientation=squarish',
      text: 'Hi! I\'m feeling a bit anxious about my upcoming scan',
      timestamp: '10:00 AM',
      isMe: false,
      sentAt: Date.now() - 18000000,
      timeline: 'Yesterday'
    },
    {
      id: 'n2',
      sender: 'You',
      text: 'I understand completely. It\'s normal to feel that way',
      timestamp: '10:15 AM',
      isMe: true,
      sentAt: Date.now() - 17100000,
      deliveryStatus: 'seen',
      timeline: 'Yesterday'
    },
    {
      id: 'n3',
      sender: 'You',
      text: 'Would you like to talk about it?',
      timestamp: '10:16 AM',
      isMe: true,
      sentAt: Date.now() - 17000000,
      deliveryStatus: 'seen',
      timeline: 'Yesterday'
    },
    {
      id: 'n4',
      sender: 'Nancy',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20young%20african%20woman%2C%20natural%20expression%2C%20warm%20lighting%2C%20clean%20background&width=200&height=200&seq=nancy&orientation=squarish',
      text: 'Yes please. I keep thinking about worst case scenarios',
      timestamp: '10:30 AM',
      isMe: false,
      sentAt: Date.now() - 16200000,
      timeline: 'Yesterday'
    },
    {
      id: 'n5',
      sender: 'You',
      text: 'Try to focus on the present moment. You\'re doing everything right',
      timestamp: '10:35 AM',
      isMe: true,
      sentAt: Date.now() - 15900000,
      deliveryStatus: 'seen',
      timeline: 'Yesterday'
    },
    {
      id: 'n6',
      sender: 'Nancy',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20young%20african%20woman%2C%20natural%20expression%2C%20warm%20lighting%2C%20clean%20background&width=200&height=200&seq=nancy&orientation=squarish',
      text: 'Thank you. That helps 💕',
      timestamp: '10:40 AM',
      isMe: false,
      sentAt: Date.now() - 15600000,
      reactions: [
        { userId: 'user1', emoji: '❤️', userName: 'You' }
      ],
      timeline: 'Yesterday'
    },
    {
      id: 'n7',
      sender: 'Nancy',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20young%20african%20woman%2C%20natural%20expression%2C%20warm%20lighting%2C%20clean%20background&width=200&height=200&seq=nancy&orientation=squarish',
      text: 'See you at the support group!',
      timestamp: '5:00 PM',
      isMe: false,
      sentAt: Date.now() - 18000,
      timeline: 'Today'
    }
  ],

  // Kristie - Kin conversation
  '4': [
    {
      id: 'k1',
      sender: 'Kristie',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20gentle%20expression%2C%20soft%20lighting%2C%20clean%20background&width=200&height=200&seq=kristie&orientation=squarish',
      text: 'Good morning! Just wanted to check in',
      timestamp: '8:00 AM',
      isMe: false,
      sentAt: Date.now() - 14400000,
      timeline: 'Today'
    },
    {
      id: 'k2',
      sender: 'You',
      text: 'Morning Kristie! How are you feeling today?',
      timestamp: '8:15 AM',
      isMe: true,
      sentAt: Date.now() - 13500000,
      deliveryStatus: 'seen',
      timeline: 'Today'
    },
    {
      id: 'k3',
      sender: 'Kristie',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20gentle%20expression%2C%20soft%20lighting%2C%20clean%20background&width=200&height=200&seq=kristie&orientation=squarish',
      text: 'A bit tired but hanging in there. Your support means everything 💕',
      timestamp: '8:30 AM',
      isMe: false,
      sentAt: Date.now() - 12600000,
      reactions: [
        { userId: 'user1', emoji: '❤️', userName: 'You' }
      ],
      timeline: 'Today'
    },
    {
      id: 'k4',
      sender: 'You',
      text: 'Always here for you! Let me know if you need anything',
      timestamp: '8:35 AM',
      isMe: true,
      sentAt: Date.now() - 12300000,
      deliveryStatus: 'seen',
      timeline: 'Today'
    },
    {
      id: 'k5',
      sender: 'Kristie',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20gentle%20expression%2C%20soft%20lighting%2C%20clean%20background&width=200&height=200&seq=kristie&orientation=squarish',
      text: 'Thank you so much. You\'re the best! 🙏',
      timestamp: '8:40 AM',
      isMe: false,
      sentAt: Date.now() - 12000000,
      timeline: 'Today'
    },
    {
      id: 'k6',
      sender: 'You',
      media: 'https://readdy.ai/api/search-image?query=beautiful%20sunrise%20over%20nairobi%20city%20skyline%20peaceful%20morning%20golden%20light&width=600&height=400&seq=sunrise1&orientation=landscape',
      text: 'Thought you might like this sunrise photo from this morning 🌅',
      timestamp: '9:00 AM',
      isMe: true,
      sentAt: Date.now() - 10800000,
      deliveryStatus: 'seen',
      timeline: 'Today'
    },
    {
      id: 'k7',
      sender: 'Kristie',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20gentle%20expression%2C%20soft%20lighting%2C%20clean%20background&width=200&height=200&seq=kristie&orientation=squarish',
      text: 'Beautiful! Thank you for sharing 😊',
      timestamp: '9:05 AM',
      isMe: false,
      sentAt: Date.now() - 10500000,
      reactions: [
        { userId: 'user1', emoji: '😊', userName: 'You' }
      ],
      timeline: 'Today'
    }
  ],

  // Breast Cancer Warriors - Group chat with moderator
  'g1': [
    {
      id: 'bcw1',
      sender: 'Dr. Grace Mwangi',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20doctor%2C%20warm%20smile%2C%20medical%20coat%2C%20confident%20expression&width=200&height=200&seq=drgrace&orientation=squarish',
      text: 'Good morning warriors! Remember, you are stronger than you think 💪',
      timestamp: '7:00 AM',
      isMe: false,
      isModerator: true,
      sentAt: Date.now() - 36000000,
      timeline: 'Yesterday'
    },
    {
      id: 'bcw2',
      sender: 'Nancy',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20young%20african%20woman%2C%20natural%20expression%2C%20warm%20lighting%2C%20clean%20background&width=200&height=200&seq=nancy&orientation=squarish',
      text: 'Good morning everyone! How is everyone doing today?',
      timestamp: '8:00 AM',
      isMe: false,
      sentAt: Date.now() - 32400000,
      timeline: 'Yesterday'
    },
    {
      id: 'bcw3',
      sender: 'Michelle',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=michelle&orientation=squarish',
      text: 'Doing well! Just finished my morning walk.',
      timestamp: '8:15 AM',
      isMe: false,
      replyTo: {
        id: 'bcw2',
        sender: 'Nancy',
        text: 'Good morning everyone! How is everyone doing today?'
      },
      sentAt: Date.now() - 31500000,
      timeline: 'Yesterday'
    },
    {
      id: 'bcw4',
      sender: 'Sarah',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%20with%20bright%20smile%2C%20confident%20expression%2C%20natural%20lighting&width=200&height=200&seq=sarah&orientation=squarish',
      text: 'Morning ladies! Feeling grateful today 🙏',
      timestamp: '8:20 AM',
      isMe: false,
      sentAt: Date.now() - 31200000,
      reactions: [
        { userId: 'user1', emoji: '❤️', userName: 'You' },
        { userId: 'user2', emoji: '🙏', userName: 'Michelle' },
        { userId: 'user3', emoji: '😊', userName: 'Nancy' }
      ],
      timeline: 'Yesterday'
    },
    {
      id: 'bcw5',
      sender: 'Kristie',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20gentle%20expression%2C%20soft%20lighting%2C%20clean%20background&width=200&height=200&seq=kristie&orientation=squarish',
      text: 'Had a rough night but trying to stay positive',
      timestamp: '8:30 AM',
      isMe: false,
      sentAt: Date.now() - 30600000,
      timeline: 'Yesterday'
    },
    {
      id: 'bcw6',
      sender: 'You',
      text: 'Sending you strength Kristie 💪',
      timestamp: '8:35 AM',
      isMe: true,
      sentAt: Date.now() - 30300000,
      replyTo: {
        id: 'bcw5',
        sender: 'Kristie',
        text: 'Had a rough night but trying to stay positive'
      },
      timeline: 'Yesterday'
    },
    {
      id: 'bcw7',
      sender: 'Michelle',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=michelle&orientation=squarish',
      text: 'We\'re all here for you! 💕',
      timestamp: '8:36 AM',
      isMe: false,
      sentAt: Date.now() - 30240000,
      replyTo: {
        id: 'bcw5',
        sender: 'Kristie',
        text: 'Had a rough night but trying to stay positive'
      },
      timeline: 'Yesterday'
    },
    {
      id: 'bcw8',
      sender: 'Dr. Grace Mwangi',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20doctor%2C%20warm%20smile%2C%20medical%20coat%2C%20confident%20expression&width=200&height=200&seq=drgrace&orientation=squarish',
      text: 'Kristie, remember to reach out if you need support. We\'re here for you 24/7',
      timestamp: '8:38 AM',
      isMe: false,
      isModerator: true,
      sentAt: Date.now() - 30120000,
      replyTo: {
        id: 'bcw5',
        sender: 'Kristie',
        text: 'Had a rough night but trying to stay positive'
      },
      timeline: 'Yesterday'
    },
    {
      id: 'bcw9',
      sender: 'Kristie',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20gentle%20expression%2C%20soft%20lighting%2C%20clean%20background&width=200&height=200&seq=kristie&orientation=squarish',
      text: 'Thank you all so much. This group means everything to me',
      timestamp: '8:40 AM',
      isMe: false,
      sentAt: Date.now() - 30000000,
      reactions: [
        { userId: 'user1', emoji: '❤️', userName: 'You' },
        { userId: 'user2', emoji: '❤️', userName: 'Michelle' },
        { userId: 'user3', emoji: '❤️', userName: 'Sarah' },
        { userId: 'user4', emoji: '❤️', userName: 'Nancy' }
      ],
      timeline: 'Yesterday'
    },
    {
      id: 'bcw10',
      sender: 'Nancy',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20young%20african%20woman%2C%20natural%20expression%2C%20warm%20lighting%2C%20clean%20background&width=200&height=200&seq=nancy&orientation=squarish',
      text: 'Anyone tried the new treatment Dr. Johnson mentioned?',
      timestamp: '9:30 AM',
      isMe: false,
      sentAt: Date.now() - 27000000,
      timeline: 'Yesterday'
    },
    {
      id: 'bcw11',
      sender: 'Sarah',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%20with%20bright%20smile%2C%20confident%20expression%2C%20natural%20lighting&width=200&height=200&seq=sarah&orientation=squarish',
      text: 'Yes! I started it last month',
      timestamp: '9:35 AM',
      isMe: false,
      sentAt: Date.now() - 26700000,
      replyTo: {
        id: 'bcw10',
        sender: 'Nancy',
        text: 'Anyone tried the new treatment Dr. Johnson mentioned?'
      },
      timeline: 'Yesterday'
    },
    {
      id: 'bcw12',
      sender: 'Nancy',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20young%20african%20woman%2C%20natural%20expression%2C%20warm%20lighting%2C%20clean%20background&width=200&height=200&seq=nancy&orientation=squarish',
      text: 'How is it going? Any side effects?',
      timestamp: '9:40 AM',
      isMe: false,
      sentAt: Date.now() - 26400000,
      timeline: 'Yesterday'
    },
    {
      id: 'bcw13',
      sender: 'Sarah',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%20with%20bright%20smile%2C%20confident%20expression%2C%20natural%20lighting&width=200&height=200&seq=sarah&orientation=squarish',
      text: 'Much milder than the previous one! Less fatigue',
      timestamp: '9:45 AM',
      isMe: false,
      sentAt: Date.now() - 26100000,
      timeline: 'Yesterday'
    },
    {
      id: 'bcw14',
      sender: 'You',
      text: 'That\'s encouraging! I have my consultation next week',
      timestamp: '9:50 AM',
      isMe: true,
      sentAt: Date.now() - 25800000,
      replyTo: {
        id: 'bcw13',
        sender: 'Sarah',
        text: 'Much milder than the previous one! Less fatigue'
      },
      timeline: 'Yesterday'
    },
    {
      id: 'bcw15',
      sender: 'Sarah',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%20with%20bright%20smile%2C%20confident%20expression%2C%20natural%20lighting&width=200&height=200&seq=sarah&orientation=squarish',
      text: 'Feel free to message me if you have questions!',
      timestamp: '9:55 AM',
      isMe: false,
      sentAt: Date.now() - 25500000,
      timeline: 'Yesterday'
    },
    {
      id: 'bcw16',
      sender: 'Dr. Grace Mwangi',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20doctor%2C%20warm%20smile%2C%20medical%20coat%2C%20confident%20expression&width=200&height=200&seq=drgrace&orientation=squarish',
      text: 'Ladies, reminder about our meetup this Saturday at 2 PM! We\'ll meet at Karura Forest for a gentle walk 🌳',
      timestamp: '2:00 PM',
      isMe: false,
      isModerator: true,
      sentAt: Date.now() - 10800000,
      timeline: 'Today'
    },
    {
      id: 'bcw17',
      sender: 'Nancy',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20young%20african%20woman%2C%20natural%20expression%2C%20warm%20lighting%2C%20clean%20background&width=200&height=200&seq=nancy&orientation=squarish',
      text: 'I\'ll be there! Can\'t wait to see everyone',
      timestamp: '2:05 PM',
      isMe: false,
      sentAt: Date.now() - 10500000,
      reactions: [
        { userId: 'user1', emoji: '😊', userName: 'Michelle' }
      ],
      timeline: 'Today'
    },
    {
      id: 'bcw18',
      sender: 'You',
      text: 'Count me in! What time?',
      timestamp: '2:10 PM',
      isMe: true,
      sentAt: Date.now() - 10200000,
      timeline: 'Today'
    },
    {
      id: 'bcw19',
      sender: 'Michelle',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=michelle&orientation=squarish',
      text: '2 PM at Karura Forest. We\'ll do a gentle walk',
      timestamp: '2:15 PM',
      isMe: false,
      sentAt: Date.now() - 9900000,
      replyTo: {
        id: 'bcw18',
        sender: 'You',
        text: 'Count me in! What time?'
      },
      timeline: 'Today'
    },
    {
      id: 'bcw20',
      sender: 'Kristie',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20gentle%20expression%2C%20soft%20lighting%2C%20clean%20background&width=200&height=200&seq=kristie&orientation=squarish',
      text: 'I might join if I\'m feeling up to it',
      timestamp: '2:20 PM',
      isMe: false,
      sentAt: Date.now() - 9600000,
      timeline: 'Today'
    },
    {
      id: 'bcw21',
      sender: 'Sarah',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%20with%20bright%20smile%2C%20confident%20expression%2C%20natural%20lighting&width=200&height=200&seq=sarah&orientation=squarish',
      text: 'No pressure Kristie! We understand 💕',
      timestamp: '2:25 PM',
      isMe: false,
      sentAt: Date.now() - 9300000,
      replyTo: {
        id: 'bcw20',
        sender: 'Kristie',
        text: 'I might join if I\'m feeling up to it'
      },
      timeline: 'Today'
    },
    {
      id: 'bcw22',
      sender: 'Sarah',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%20with%20bright%20smile%2C%20confident%20expression%2C%20natural%20lighting&width=200&height=200&seq=sarah&orientation=squarish',
      text: 'The new treatment is working well!',
      timestamp: '3:00 PM',
      isMe: false,
      sentAt: Date.now() - 7200000,
      reactions: [
        { userId: 'user1', emoji: '🎉', userName: 'You' },
        { userId: 'user2', emoji: '❤️', userName: 'Michelle' },
        { userId: 'user3', emoji: '🙏', userName: 'Nancy' },
        { userId: 'user4', emoji: '😊', userName: 'Kristie' }
      ],
      timeline: 'Today'
    }
  ],

  // Caregivers Support - Group chat
  'g2': [
    {
      id: 'cg1',
      sender: 'George',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20man%2C%20friendly%20expression%2C%20natural%20lighting%2C%20clean%20background&width=200&height=200&seq=george&orientation=squarish',
      text: 'Good morning everyone! Hope you all had a restful night.',
      timestamp: '8:15 AM',
      isMe: false,
      sentAt: Date.now() - 28800000,
      reactions: [
        { userId: 'user1', emoji: '❤️', userName: 'Mary' },
        { userId: 'user2', emoji: '❤️', userName: 'James' }
      ],
      timeline: 'Today'
    },
    {
      id: 'cg2',
      sender: 'Mary Wanjiru',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20warm%20smile%2C%20natural%20lighting&width=200&height=200&seq=maryw&orientation=squarish',
      text: 'Morning George! I had a tough night. My mom was in a lot of pain and I felt so helpless.',
      timestamp: '8:32 AM',
      isMe: false,
      sentAt: Date.now() - 27480000,
      reactions: [
        { userId: 'user1', emoji: '🤗', userName: 'George' },
        { userId: 'user2', emoji: '🤗', userName: 'James' }
      ],
      timeline: 'Today'
    },
    {
      id: 'cg3',
      sender: 'James Omondi',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20african%20man%2C%20kind%20expression%2C%20casual%20attire%2C%20warm%20lighting&width=200&height=200&seq=jamesomondi&orientation=squarish',
      text: 'Mary, I understand completely. Those nights are the hardest. Have you tried the breathing exercises we discussed last week?',
      timestamp: '8:45 AM',
      isMe: false,
      sentAt: Date.now() - 26700000,
      timeline: 'Today'
    },
    {
      id: 'cg4',
      sender: 'Mary Wanjiru',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20warm%20smile%2C%20natural%20lighting&width=200&height=200&seq=maryw&orientation=squarish',
      text: 'Yes, I did try them. They helped a bit. Thank you for reminding me.',
      timestamp: '8:50 AM',
      isMe: false,
      sentAt: Date.now() - 26400000,
      reactions: [
        { userId: 'user1', emoji: '💪', userName: 'James' },
        { userId: 'user2', emoji: '💪', userName: 'George' }
      ],
      timeline: 'Today'
    },
    {
      id: 'cg5',
      sender: 'Peter Kamau',
      senderAvatar: 'https://readdy.ai/api/search-image?query=kind%20african%20male%20caregiver%20portrait%20gentle%20professional&width=200&height=200&seq=mod4&orientation=squarish',
      text: 'Remember everyone, it\'s okay to feel overwhelmed. You\'re doing an amazing job.',
      timestamp: '9:10 AM',
      isMe: false,
      isModerator: true,
      sentAt: Date.now() - 25200000,
      reactions: [
        { userId: 'user1', emoji: '🙏', userName: 'George' },
        { userId: 'user2', emoji: '🙏', userName: 'Mary' },
        { userId: 'user3', emoji: '🙏', userName: 'James' }
      ],
      timeline: 'Today'
    },
    {
      id: 'cg6',
      sender: 'Grace Akinyi',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20compassionate%20expression%2C%20natural%20lighting&width=200&height=200&seq=gracea&orientation=squarish',
      text: 'I have a question for everyone. How do you handle it when your loved one refuses to take their medication?',
      timestamp: '10:25 AM',
      isMe: false,
      sentAt: Date.now() - 20700000,
      timeline: 'Today'
    },
    {
      id: 'cg7',
      sender: 'George',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20man%2C%20friendly%20expression%2C%20natural%20lighting%2C%20clean%20background&width=200&height=200&seq=george&orientation=squarish',
      text: 'Grace, I\'ve been there. With my wife, I found that explaining why each medication is important helps.',
      timestamp: '10:40 AM',
      isMe: false,
      sentAt: Date.now() - 19800000,
      reactions: [
        { userId: 'user1', emoji: '👍', userName: 'Grace' },
        { userId: 'user2', emoji: '👍', userName: 'Mary' }
      ],
      timeline: 'Today'
    },
    {
      id: 'cg8',
      sender: 'John Maina',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20man%2C%20serious%20expression%2C%20natural%20lighting&width=200&height=200&seq=johnm&orientation=squarish',
      text: 'I also set up a medication schedule with alarms. It creates a routine.',
      timestamp: '10:55 AM',
      isMe: false,
      sentAt: Date.now() - 18900000,
      media: 'https://readdy.ai/api/search-image?query=medication%20schedule%20chart%20with%20times%20and%20pills%20organized%20neatly%20on%20white%20background&width=600&height=400&seq=medschedule&orientation=landscape',
      timeline: 'Today'
    },
    {
      id: 'cg9',
      sender: 'Grace Akinyi',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20woman%2C%20compassionate%20expression%2C%20natural%20lighting&width=200&height=200&seq=gracea&orientation=squarish',
      text: 'Thank you both! These are really helpful suggestions.',
      timestamp: '11:10 AM',
      isMe: false,
      sentAt: Date.now() - 18000000,
      reactions: [
        { userId: 'user1', emoji: '❤️', userName: 'George' },
        { userId: 'user2', emoji: '❤️', userName: 'John' }
      ],
      timeline: 'Today'
    },
    {
      id: 'cg10',
      sender: 'David Ochieng',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20man%2C%20friendly%20expression%2C%20natural%20lighting&width=200&height=200&seq=davido&orientation=squarish',
      text: 'I wanted to share something positive today. My brother smiled for the first time in weeks yesterday! 💙',
      timestamp: '2:15 PM',
      isMe: false,
      sentAt: Date.now() - 7200000,
      reactions: [
        { userId: 'user1', emoji: '🎉', userName: 'George' },
        { userId: 'user2', emoji: '🎉', userName: 'Mary' },
        { userId: 'user3', emoji: '❤️', userName: 'James' },
        { userId: 'user4', emoji: '❤️', userName: 'Grace' }
      ],
      timeline: 'Today'
    },
    {
      id: 'cg11',
      sender: 'George',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20african%20man%2C%20friendly%20expression%2C%20natural%20lighting%2C%20clean%20background&width=200&height=200&seq=george&orientation=squarish',
      text: 'David, that\'s wonderful! Those moments make everything worthwhile.',
      timestamp: '2:30 PM',
      isMe: false,
      sentAt: Date.now() - 6300000,
      reactions: [
        { userId: 'user1', emoji: '🙏', userName: 'David' }
      ],
      timeline: 'Today'
    },
    {
      id: 'cg12',
      sender: 'Peter Kamau',
      senderAvatar: 'https://readdy.ai/api/search-image?query=kind%20african%20male%20caregiver%20portrait%20gentle%20professional&width=200&height=200&seq=mod4&orientation=squarish',
      text: 'Remember, taking care of yourself isn\'t optional - it\'s essential. Have a peaceful evening everyone. 🌙',
      timestamp: '6:45 PM',
      isMe: false,
      isModerator: true,
      sentAt: Date.now() - 900000,
      reactions: [
        { userId: 'user1', emoji: '🙏', userName: 'George' },
        { userId: 'user2', emoji: '🙏', userName: 'Mary' },
        { userId: 'user3', emoji: '❤️', userName: 'James' },
        { userId: 'user4', emoji: '❤️', userName: 'Grace' }
      ],
      timeline: 'Today'
    }
  ],

  // Dr. Grace Mwangi - HCP conversation
  'h2': [
    {
      id: 'dg1',
      sender: 'Dr. Grace Mwangi',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20doctor%2C%20warm%20smile%2C%20medical%20coat%2C%20confident%20expression&width=200&height=200&seq=drgrace&orientation=squarish',
      text: 'Hello! I wanted to follow up on your recent consultation.',
      timestamp: '10:00 AM',
      isMe: false,
      sentAt: Date.now() - 18000000,
      timeline: 'Today'
    },
    {
      id: 'dg2',
      sender: 'You',
      text: 'Hi Dr. Grace! Thank you for reaching out.',
      timestamp: '10:15 AM',
      isMe: true,
      sentAt: Date.now() - 17100000,
      deliveryStatus: 'seen',
      timeline: 'Today'
    },
    {
      id: 'dg3',
      sender: 'Dr. Grace Mwangi',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20doctor%2C%20warm%20smile%2C%20medical%20coat%2C%20confident%20expression&width=200&height=200&seq=drgrace&orientation=squarish',
      text: 'How have you been feeling since starting the new treatment plan?',
      timestamp: '10:20 AM',
      isMe: false,
      sentAt: Date.now() - 16800000,
      timeline: 'Today'
    },
    {
      id: 'dg4',
      sender: 'You',
      text: 'Much better! The side effects are minimal compared to before.',
      timestamp: '10:25 AM',
      isMe: true,
      sentAt: Date.now() - 16500000,
      deliveryStatus: 'seen',
      timeline: 'Today'
    },
    {
      id: 'dg5',
      sender: 'Dr. Grace Mwangi',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20doctor%2C%20warm%20smile%2C%20medical%20coat%2C%20confident%20expression&width=200&height=200&seq=drgrace&orientation=squarish',
      text: 'That\'s excellent news! Continue with the current dosage and let me know if anything changes.',
      timestamp: '10:30 AM',
      isMe: false,
      sentAt: Date.now() - 16200000,
      timeline: 'Today'
    },
    {
      id: 'dg6',
      sender: 'You',
      text: 'Will do. Thank you for your care and support!',
      timestamp: '10:35 AM',
      isMe: true,
      sentAt: Date.now() - 15900000,
      deliveryStatus: 'delivered',
      timeline: 'Today'
    }
  ],

  // Seller conversation with product inquiry
  's1': [
    {
      id: 'sell1',
      sender: 'You',
      text: 'Hi! I\'m interested in the wheelchair you listed',
      timestamp: '10:00 AM',
      isMe: true,
      sentAt: Date.now() - 14400000,
      deliveryStatus: 'seen',
      media: 'https://readdy.ai/api/search-image?query=modern%20lightweight%20wheelchair%20on%20clean%20white%20background%2C%20medical%20equipment%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=wchair1&orientation=squarish',
      campaignContext: {
        title: 'Wheelchair - Barely Used',
        caption: 'Lightweight wheelchair in excellent condition. Used for only 2 months during recovery. Foldable for easy storage and transport. KES 8,500',
        type: 'product'
      },
      timeline: 'Today'
    },
    {
      id: 'sell2',
      sender: 'Sarah Mwangi',
      senderAvatar: 'https://readdy.ai/api/search-image?query=african%20woman%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=seller1&orientation=squarish',
      text: 'Hi! Yes, it\'s still available. It\'s in excellent condition',
      timestamp: '10:15 AM',
      isMe: false,
      sentAt: Date.now() - 13500000,
      timeline: 'Today'
    },
    {
      id: 'sell3',
      sender: 'You',
      text: 'Great! Can I come see it this weekend?',
      timestamp: '10:20 AM',
      isMe: true,
      sentAt: Date.now() - 13200000,
      deliveryStatus: 'seen',
      timeline: 'Today'
    },
    {
      id: 'sell4',
      sender: 'Sarah Mwangi',
      senderAvatar: 'https://readdy.ai/api/search-image?query=african%20woman%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=seller1&orientation=squarish',
      text: 'Of course! Saturday afternoon works for me. I\'m in Westlands',
      timestamp: '10:25 AM',
      isMe: false,
      sentAt: Date.now() - 12900000,
      timeline: 'Today'
    },
    {
      id: 'sell5',
      sender: 'You',
      text: 'Perfect! I\'ll message you on Friday to confirm',
      timestamp: '10:30 AM',
      isMe: true,
      sentAt: Date.now() - 12600000,
      deliveryStatus: 'delivered',
      timeline: 'Today'
    }
  ],

  // Dr. Sarah Johnson - HCP conversation
  'h1': [
    {
      id: 'hcp1',
      sender: 'Dr. Sarah Johnson',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20female%20doctor%20in%20white%20coat%2C%20confident%20smile%2C%20medical%20professional%2C%20clean%20background&width=200&height=200&seq=drsarah&orientation=squarish',
      text: 'Good afternoon! I wanted to follow up on your recent visit',
      timestamp: '2:00 PM',
      isMe: false,
      sentAt: Date.now() - 7200000,
      timeline: 'Today'
    },
    {
      id: 'hcp2',
      sender: 'You',
      text: 'Hi Dr. Johnson! Thank you for checking in',
      timestamp: '2:05 PM',
      isMe: true,
      sentAt: Date.now() - 6900000,
      deliveryStatus: 'seen',
      timeline: 'Today'
    },
    {
      id: 'hcp3',
      sender: 'Dr. Sarah Johnson',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20female%20doctor%20in%20white%20coat%2C%20confident%20smile%2C%20medical%20professional%2C%20clean%20background&width=200&height=200&seq=drsarah&orientation=squarish',
      text: 'Your test results are ready. Everything looks good!',
      timestamp: '2:10 PM',
      isMe: false,
      sentAt: Date.now() - 6600000,
      timeline: 'Today'
    },
    {
      id: 'hcp4',
      sender: 'You',
      text: 'That\'s such a relief! Thank you so much',
      timestamp: '2:12 PM',
      isMe: true,
      sentAt: Date.now() - 6480000,
      deliveryStatus: 'seen',
      timeline: 'Today'
    },
    {
      id: 'hcp5',
      sender: 'Dr. Sarah Johnson',
      senderAvatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20female%20doctor%20in%20white%20coat%2C%20confident%20smile%2C%20medical%20professional%2C%20clean%20background&width=200&height=200&seq=drsarah&orientation=squarish',
      text: 'Continue with your current medication. Let\'s schedule a follow-up in 3 months',
      timestamp: '2:15 PM',
      isMe: false,
      sentAt: Date.now() - 6300000,
      timeline: 'Today'
    },
    {
      id: 'hcp6',
      sender: 'You',
      text: 'Will do. Should I book through the hospital portal?',
      timestamp: '2:18 PM',
      isMe: true,
      sentAt: Date.now() - 6120000,
      deliveryStatus: 'delivered',
      timeline: 'Today'
    }
  ]
};