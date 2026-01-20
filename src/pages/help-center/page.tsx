
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FeedbackModal from '../settings/components/FeedbackModal';

export default function HelpCenterPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const categories = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: 'ri-rocket-line',
      color: 'bg-teal-100 text-teal-600',
      faqs: [
        {
          question: 'How do I create an account?',
          answer: 'Tap "Sign Up" on the login screen, enter your email and create a password. You\'ll receive a verification email to confirm your account.'
        },
        {
          question: 'How do I set up my profile?',
          answer: 'Go to Profile > Edit Profile. Add your photo, name, due date, and other information you\'d like to share with the community.'
        },
        {
          question: 'What features are available?',
          answer: 'Our app includes mood tracking, symptom logging, journal entries, community groups, marketplace, appointment booking, and more!'
        }
      ]
    },
    {
      id: 'mood-tracking',
      title: 'Mood & Symptom Tracking',
      icon: 'ri-emotion-line',
      color: 'bg-purple-100 text-purple-600',
      faqs: [
        {
          question: 'How do I log my mood?',
          answer: 'Tap the "Add Mood" button on the home screen or MyTracker page. Select your mood, add notes if desired, and save.'
        },
        {
          question: 'Can I track symptoms?',
          answer: 'Yes! Go to MyTracker > Symptom Tracker to log symptoms, their severity, and any notes.'
        },
        {
          question: 'How do I view my mood history?',
          answer: 'Visit the MyTracker page to see your mood calendar, trends, and detailed history.'
        }
      ]
    },
    {
      id: 'community',
      title: 'Community & Groups',
      icon: 'ri-group-line',
      color: 'bg-blue-100 text-blue-600',
      faqs: [
        {
          question: 'How do I join a group?',
          answer: 'Go to the Community tab, browse available groups, and tap "Join" on any group that interests you.'
        },
        {
          question: 'Can I create my own group?',
          answer: 'Yes! Tap the "+" button on the Community page and select "Create Group". Fill in the details and invite members.'
        },
        {
          question: 'How do I find events?',
          answer: 'Visit the Community tab and switch to the Events section to see upcoming events in your area.'
        }
      ]
    },
    {
      id: 'marketplace',
      title: 'Marketplace',
      icon: 'ri-shopping-bag-line',
      color: 'bg-orange-100 text-orange-600',
      faqs: [
        {
          question: 'How do I list an item for sale?',
          answer: 'Go to Marketplace, tap the "+" button, and fill in your item details including photos, price, and description. We understand the financial toll recovery takes on patients, so we do not charge sellers for listings.'
        },
        {
          question: 'How do I buy something?',
          answer: 'Browse the marketplace, tap on an item you like, and use the "Message Seller" button to arrange purchase details. We do not process transactions - we only facilitate connection and interaction. Please transact off-platform and with caution.'
        },
        {
          question: 'Is it safe to buy and sell?',
          answer: 'We facilitate connections between buyers and sellers but do not process transactions. We recommend meeting in public places, inspecting items before purchase, and using secure payment methods. Always exercise caution when transacting off-platform.'
        }
      ]
    },
    {
      id: 'appointments',
      title: 'Appointments',
      icon: 'ri-calendar-check-line',
      color: 'bg-green-100 text-green-600',
      faqs: [
        {
          question: 'How do I book an appointment?',
          answer: 'Go to Appointments > Book Appointment, search for a provider, select a date and time, and confirm your booking.'
        },
        {
          question: 'Can I reschedule an appointment?',
          answer: 'Yes! Open your appointment details and tap "Reschedule" to choose a new date and time.'
        },
        {
          question: 'How do I cancel an appointment?',
          answer: 'Open the appointment details and tap "Cancel Appointment". Please cancel at least 24 hours in advance when possible.'
        }
      ]
    },
    {
      id: 'privacy',
      title: 'Privacy & Security',
      icon: 'ri-shield-check-line',
      color: 'bg-red-100 text-red-600',
      faqs: [
        {
          question: 'Is my health data secure?',
          answer: 'Yes! We use end-to-end encryption and follow strict security protocols to protect your health information.'
        },
        {
          question: 'Who can see my posts?',
          answer: 'Your posts are visible to your kins and group members. You can adjust privacy settings in your profile.'
        },
        {
          question: 'How do I delete my account?',
          answer: 'Go to Settings > Account > Delete Account. Note that this action is permanent and cannot be undone.'
        }
      ]
    }
  ];

  const filteredCategories = categories.map(category => ({
    ...category,
    faqs: category.faqs.filter(faq =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.faqs.length > 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 cursor-pointer"
            >
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </button>
            <h1 className="text-xl font-semibold text-gray-900">Help Center</h1>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-teal-500 to-teal-600 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">How can we help you?</h2>
          <p className="text-teal-100 mb-6">Search our help articles or browse by category</p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl"></i>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for help..."
              className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button
            onClick={() => setShowFeedback(true)}
            className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mb-3 mx-auto">
              <i className="ri-feedback-line text-2xl text-teal-600"></i>
            </div>
            <h3 className="font-semibold text-gray-900 text-center">Send Feedback</h3>
          </button>
          
          <button
            onClick={() => navigate('/settings')}
            className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-3 mx-auto">
              <i className="ri-customer-service-line text-2xl text-purple-600"></i>
            </div>
            <h3 className="font-semibold text-gray-900 text-center">Contact Support</h3>
          </button>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-4">
          {filteredCategories.map((category) => (
            <div key={category.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <button
                onClick={() => setExpandedCategory(expandedCategory === category.id ? null : category.id)}
                className="w-full p-6 flex items-center justify-between cursor-pointer hover:bg-gray-50"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center`}>
                    <i className={`${category.icon} text-2xl`}></i>
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900">{category.title}</h3>
                    <p className="text-sm text-gray-500">{category.faqs.length} articles</p>
                  </div>
                </div>
                <i className={`ri-arrow-${expandedCategory === category.id ? 'up' : 'down'}-s-line text-xl text-gray-400`}></i>
              </button>

              {expandedCategory === category.id && (
                <div className="border-t border-gray-100">
                  {category.faqs.map((faq, index) => (
                    <div key={index} className="p-6 border-b border-gray-100 last:border-b-0">
                      <h4 className="font-semibold text-gray-900 mb-2">{faq.question}</h4>
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still Need Help */}
        <div className="mt-8 bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mx-auto mb-4">
            <i className="ri-question-line text-3xl text-teal-600"></i>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Still need help?</h3>
          <p className="text-gray-600 mb-6">Can't find what you're looking for? Our support team is here to help!</p>
          <button
            onClick={() => navigate('/settings')}
            className="px-8 py-3 bg-teal-500 text-white rounded-xl font-medium hover:bg-teal-600 whitespace-nowrap cursor-pointer"
          >
            Contact Support
          </button>
        </div>
      </div>

      {/* Feedback Modal */}
      {showFeedback && (
        <FeedbackModal
          isOpen={showFeedback}
          onClose={() => setShowFeedback(false)}
          onSubmit={(feedback) => {
            console.log('Feedback submitted:', feedback);
            setShowFeedback(false);
          }}
        />
      )}
    </div>
  );
}
