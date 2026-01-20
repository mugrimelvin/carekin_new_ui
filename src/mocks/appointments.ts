export const appointmentsData = [
  {
    id: 'apt_1',
    date: 'Nov 25, 2025',
    time: '2:30 PM',
    providerName: 'Dr. Sarah Johnson',
    providerAvatar: 'https://readdy.ai/api/search-image?query=professional%20female%20doctor%20in%20white%20coat%20smiling%20warmly%20in%20modern%20medical%20office%20with%20stethoscope%20around%20neck%20clean%20simple%20background&width=400&height=400&seq=doc1&orientation=squarish',
    appointmentType: 'General Consultation',
    status: 'confirmed' as const,
    location: 'Nairobi Women\'s Hospital, Hurlingham, Nairobi',
    phone: '+254 712 345 678',
    notes: 'Please bring your medical records and insurance card.',
    campaignReference: {
      id: 'camp_1',
      title: 'Free Health Screening for Women',
      thumbnail: 'https://readdy.ai/api/search-image?query=healthcare%20screening%20campaign%20poster%20with%20medical%20equipment%20stethoscope%20and%20heart%20symbol%20clean%20professional%20design%20simple%20background&width=400&height=400&seq=camp1&orientation=squarish'
    }
  },
  {
    id: 'apt_2',
    date: 'Nov 28, 2025',
    time: '10:00 AM',
    providerName: 'Dr. Michael Omondi',
    providerAvatar: 'https://readdy.ai/api/search-image?query=professional%20male%20doctor%20in%20white%20coat%20with%20stethoscope%20smiling%20confidently%20in%20modern%20clinic%20clean%20simple%20background&width=400&height=400&seq=doc2&orientation=squarish',
    appointmentType: 'Follow-up Consultation',
    status: 'pending' as const,
    location: 'Aga Khan University Hospital, Parklands, Nairobi',
    phone: '+254 722 456 789',
    notes: 'Follow-up for blood pressure monitoring.'
  },
  {
    id: 'apt_3',
    date: 'Dec 5, 2025',
    time: '3:00 PM',
    providerName: 'Dr. Grace Wanjiru',
    providerAvatar: 'https://readdy.ai/api/search-image?query=professional%20female%20doctor%20with%20glasses%20in%20white%20coat%20holding%20clipboard%20smiling%20warmly%20in%20medical%20office%20clean%20simple%20background&width=400&height=400&seq=doc3&orientation=squarish',
    appointmentType: 'Dental Checkup',
    status: 'upcoming' as const,
    location: 'Dental Care Clinic, Westlands, Nairobi',
    phone: '+254 733 567 890'
  },
  {
    id: 'apt_4',
    date: 'Oct 15, 2025',
    time: '11:30 AM',
    providerName: 'Dr. James Kimani',
    providerAvatar: 'https://readdy.ai/api/search-image?query=professional%20male%20doctor%20in%20white%20coat%20with%20stethoscope%20in%20modern%20hospital%20setting%20smiling%20friendly%20clean%20simple%20background&width=400&height=400&seq=doc4&orientation=squarish',
    appointmentType: 'Annual Physical Exam',
    status: 'past' as const,
    location: 'Kenyatta National Hospital, Nairobi',
    phone: '+254 744 678 901',
    notes: 'Completed annual checkup. All results normal.'
  },
  {
    id: 'apt_5',
    date: 'Oct 20, 2025',
    time: '9:00 AM',
    providerName: 'Dr. Lucy Muthoni',
    providerAvatar: 'https://readdy.ai/api/search-image?query=professional%20female%20doctor%20in%20white%20coat%20with%20stethoscope%20smiling%20warmly%20in%20bright%20medical%20office%20clean%20simple%20background&width=400&height=400&seq=doc5&orientation=squarish',
    appointmentType: 'Vaccination',
    status: 'cancelled' as const,
    location: 'Gertrude\'s Children\'s Hospital, Muthaiga, Nairobi',
    phone: '+254 755 789 012',
    notes: 'Cancelled due to scheduling conflict.'
  }
];

export const providersData = [
  {
    id: 'prov_1',
    name: 'Dr. Sarah Johnson',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20doctor%20in%20white%20coat%20smiling%20warmly%20in%20modern%20medical%20office%20with%20stethoscope%20around%20neck%20clean%20simple%20background&width=400&height=400&seq=doc1&orientation=squarish',
    specialty: 'General Practitioner',
    rating: 4.8,
    reviews: 156,
    location: 'Nairobi Women\'s Hospital, Hurlingham',
    phone: '+254 712 345 678'
  },
  {
    id: 'prov_2',
    name: 'Dr. Michael Omondi',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20male%20doctor%20in%20white%20coat%20with%20stethoscope%20smiling%20confidently%20in%20modern%20clinic%20clean%20simple%20background&width=400&height=400&seq=doc2&orientation=squarish',
    specialty: 'Cardiologist',
    rating: 4.9,
    reviews: 203,
    location: 'Aga Khan University Hospital, Parklands',
    phone: '+254 722 456 789'
  },
  {
    id: 'prov_3',
    name: 'Dr. Grace Wanjiru',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20doctor%20with%20glasses%20in%20white%20coat%20holding%20clipboard%20smiling%20warmly%20in%20medical%20office%20clean%20simple%20background&width=400&height=400&seq=doc3&orientation=squarish',
    specialty: 'Dentist',
    rating: 4.7,
    reviews: 98,
    location: 'Dental Care Clinic, Westlands',
    phone: '+254 733 567 890'
  },
  {
    id: 'prov_4',
    name: 'Dr. James Kimani',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20male%20doctor%20in%20white%20coat%20with%20stethoscope%20in%20modern%20hospital%20setting%20smiling%20friendly%20clean%20simple%20background&width=400&height=400&seq=doc4&orientation=squarish',
    specialty: 'Internal Medicine',
    rating: 4.6,
    reviews: 142,
    location: 'Kenyatta National Hospital',
    phone: '+254 744 678 901'
  },
  {
    id: 'prov_5',
    name: 'Dr. Lucy Muthoni',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20doctor%20in%20white%20coat%20with%20stethoscope%20smiling%20warmly%20in%20bright%20medical%20office%20clean%20simple%20background&width=400&height=400&seq=doc5&orientation=squarish',
    specialty: 'Pediatrician',
    rating: 4.9,
    reviews: 187,
    location: 'Gertrude\'s Children\'s Hospital, Muthaiga',
    phone: '+254 755 789 012'
  },
  {
    id: 'prov_6',
    name: 'Dr. Peter Njoroge',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20male%20doctor%20in%20white%20coat%20smiling%20confidently%20in%20modern%20medical%20facility%20clean%20simple%20background&width=400&height=400&seq=doc6&orientation=squarish',
    specialty: 'Dermatologist',
    rating: 4.8,
    reviews: 124,
    location: 'MP Shah Hospital, Parklands',
    phone: '+254 766 890 123'
  }
];
