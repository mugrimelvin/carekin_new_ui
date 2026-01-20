import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import FeedbackModal from './components/FeedbackModal';
import CustomInput from '../../components/base/CustomInput';
import CustomTextarea from '../../components/base/CustomTextarea';
import CustomSelect from '../../components/base/CustomSelect';
import CustomCheckbox from '../../components/base/CustomCheckbox';
import CustomRange from '../../components/base/CustomRange';

export default function SettingsPage() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<string>('');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  
  // Appearance settings
  const [theme, setTheme] = useState('light');
  const [fontSize, setFontSize] = useState(16);
  const [displayDensity, setDisplayDensity] = useState('comfortable');
  const [autoPlayVideos, setAutoPlayVideos] = useState(true);
  const [autoPlayGifs, setAutoPlayGifs] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  
  // Notification settings
  const [pushNotifications, setPushNotifications] = useState({
    kinRequests: true,
    kinAccepted: true,
    newFollowers: true,
    moodUpdates: true,
    postComments: true,
    postMentions: true,
    postReactions: true,
    commentReplies: true,
    groupPosts: true,
    groupInvites: true,
    groupAnnouncements: true,
    newMessages: true,
    messageRequests: true,
    messageReactions: true,
    trackerReminders: true,
    trackerInsights: true,
    trackerMilestones: true,
    medicationReminders: true,
    symptomAlerts: true,
    journalReminders: true,
    appointmentReminders: true,
    appointmentConfirmations: true,
    moderationAlerts: true,
    sponsoredContent: false,
    marketplaceOrders: true,
    marketplaceMessages: true
  });
  
  const [emailNotifications, setEmailNotifications] = useState({
    weeklyDigest: true,
    monthlyDigest: false,
    platformUpdates: true,
    providerContent: true,
    guidelineUpdates: false,
    supportTips: true,
    securityAlerts: true,
    trackerSummary: true,
    unreadMessages: false,
    marketing: false
  });
  
  const [groupPostFrequency, setGroupPostFrequency] = useState('instant');
  const [providerContentFrequency, setProviderContentFrequency] = useState('daily');
  const [doNotDisturb, setDoNotDisturb] = useState(false);
  const [dndStart, setDndStart] = useState('22:00');
  const [dndEnd, setDndEnd] = useState('07:00');
  const [notificationSound, setNotificationSound] = useState(true);
  const [notificationVibration, setNotificationVibration] = useState(true);
  const [notificationBadge, setNotificationBadge] = useState(true);
  
  // Privacy settings
  const [profileVisibility, setProfileVisibility] = useState('kins');
  const [whoCanSendRequests, setWhoCanSendRequests] = useState('everyone');
  const [showInGroups, setShowInGroups] = useState(true);
  const [showOnlineStatus, setShowOnlineStatus] = useState(true);
  const [showGroupMemberships, setShowGroupMemberships] = useState('everyone');
  const [showMoodUpdates, setShowMoodUpdates] = useState('kins');
  const [defaultPostPrivacy, setDefaultPostPrivacy] = useState('kins');
  const [whoCanComment, setWhoCanComment] = useState('kins');
  const [allowSharing, setAllowSharing] = useState(true);
  const [whoCanMessage, setWhoCanMessage] = useState('kins');
  const [messageRequests, setMessageRequests] = useState(true);
  const [readReceipts, setReadReceipts] = useState(true);
  const [showInSearch, setShowInSearch] = useState(true);
  const [showInSuggestions, setShowInSuggestions] = useState(true);
  const [personalizedContent, setPersonalizedContent] = useState(true);
  const [analyticsSharing, setAnalyticsSharing] = useState(true);
  const [trackerPrivacy, setTrackerPrivacy] = useState('private');
  const [trackerSharing, setTrackerSharing] = useState('none');
  const [biometricAuth, setBiometricAuth] = useState(false);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  
  // Account settings
  const [name, setName] = useState('Sarah Kimani');
  const [email, setEmail] = useState('sarah.kimani@email.com');
  const [gender, setGender] = useState('female');
  const [dob, setDob] = useState('1992-05-15');
  const [location, setLocation] = useState('Nairobi, Kenya');
  const [bio, setBio] = useState('Living with chronic illness and supporting others through their health journey. 💪💕');
  const [emailPreferences, setEmailPreferences] = useState({
    marketing: false,
    research: false,
    feedback: true
  });
  
  // Modals
  const [showPauseNotifications, setShowPauseNotifications] = useState(false);
  const [showDeactivateAccount, setShowDeactivateAccount] = useState(false);
  const [showDeleteAccount, setShowDeleteAccount] = useState(false);
  const [showDeleteTracker, setShowDeleteTracker] = useState(false);
  const [showLogoutAll, setShowLogoutAll] = useState(false);
  const [showExportData, setShowExportData] = useState(false);
  const [showExportTracker, setShowExportTracker] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showSetup2FA, setShowSetup2FA] = useState(false);
  const [showBlockedMembers, setShowBlockedMembers] = useState(false);
  const [showActiveSessions, setShowActiveSessions] = useState(false);
  const [pauseDuration, setPauseDuration] = useState('1hour');
  const [deactivateDuration, setDeactivateDuration] = useState('1week');
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [securityScore] = useState(85);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  
  // Add new state for FAQ expansion
  const [expandedFAQs, setExpandedFAQs] = useState<Set<string>>(new Set());
  
  // Add blocked members state
  const [blockedMembers, setBlockedMembers] = useState<Array<{ id: string; name: string; avatar: string; blockedDate: string }>>([]);

  // Load blocked members from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('blockedMembers');
      if (stored) {
        setBlockedMembers(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('Failed to load blocked members:', e);
    }
  }, []);

  // Save blocked members to localStorage when updated
  useEffect(() => {
    try {
      localStorage.setItem('blockedMembers', JSON.stringify(blockedMembers));
    } catch (e) {
      console.warn('Failed to save blocked members:', e);
    }
  }, [blockedMembers]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };
  
  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const toggleFAQ = (id: string) => {
    const newExpanded = new Set(expandedFAQs);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedFAQs(newExpanded);
  };

  const menuItems = [
    { id: 'account', label: 'Account Settings', icon: 'ri-user-settings-line', color: '#E6E6FA' },
    { id: 'privacy', label: 'Privacy & Security', icon: 'ri-lock-line', color: '#E6E6FA' },
    { id: 'notifications', label: 'Notifications', icon: 'ri-notification-line', color: '#E6E6FA' },
    { id: 'appearance', label: 'Appearance', icon: 'ri-palette-line', color: '#E6E6FA' },
    { id: 'data', label: 'Data & Privacy', icon: 'ri-shield-line', color: '#E6E6FA' },
    { id: 'help', label: 'Help & Support', icon: 'ri-question-line', color: '#E6E6FA' },
    { id: 'about', label: 'About CareKin', icon: 'ri-information-line', color: '#E6E6FA' },
    { id: 'logout', label: 'Logout', icon: 'ri-logout-box-line', color: '#FFE6E6', textColor: '#FF1493' }
  ];

  const handleMenuClick = (id: string) => {
    if (id === 'logout') {
      navigate('/login');
      return;
    }
    setActiveSection(id);
  };

  const handleDeleteAccount = () => {
    if (deleteConfirmText.toLowerCase() === 'delete my account') {
      showToast('Account deletion initiated. Data will be removed in 90 days.');
      setShowDeleteAccount(false);
      setTimeout(() => navigate('/login'), 2000);
    }
  };

  const handleExportData = (type: 'all' | 'tracker') => {
    showToast(`Preparing your ${type === 'all' ? 'data' : 'MyTracker'} export. You'll receive an email when ready.`);
    if (type === 'all') setShowExportData(false);
    else setShowExportTracker(false);
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div 
        className="fixed top-0 left-0 right-0 bg-white z-50 px-4 py-3 flex items-center"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
      >
        <button 
          onClick={() => activeSection ? setActiveSection('') : navigate('/profile')}
          className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        >
          <i className="ri-arrow-left-line text-xl" style={{ color: '#1F2937' }}></i>
        </button>
        <h1 className="flex-1 text-center text-lg font-semibold" style={{ color: '#1F2937' }}>
          {activeSection ? menuItems.find(item => item.id === activeSection)?.label : 'Settings'}
        </h1>
        <div className="w-9"></div>
      </div>

      {/* Content */}
      <div className="pt-16 pb-8">
        
        {/* Main Menu */}
        {!activeSection && (
          <div className="px-4 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className="w-full flex items-center justify-between p-4 rounded-xl cursor-pointer active:scale-98 transition-transform"
                style={{ backgroundColor: item.color }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                    <i className={item.icon} style={{ color: item.textColor || '#003F7F', fontSize: '20px' }}></i>
                  </div>
                  <span className="text-sm font-medium" style={{ color: item.textColor || '#1F2937' }}>
                    {item.label}
                  </span>
                </div>
                <i className="ri-arrow-right-s-line text-xl" style={{ color: '#9CA3AF' }}></i>
              </button>
            ))}

            {/* Footer */}
            <div className="text-center pt-8 pb-4">
              <p className="text-xs" style={{ color: '#9CA3AF' }}>CareKin v1.0.0 (Build 100)</p>
              <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>Last updated: January 15, 2025</p>
              <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>
                Made with <span style={{ color: '#FF1493' }}>❤</span> for the patient community
              </p>
            </div>
          </div>
        )}

        {/* ACCOUNT SETTINGS */}
        {activeSection === 'account' && (
          <div className="px-4 space-y-6">
            {/* Profile Information */}
            <div>
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>Profile Information</h2>
              <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
                Manage your personal information. This affects your posts, groups, messages, and MyTracker.
              </p>
              <div className="space-y-4">
                <CustomInput
                  label="Full Name (First Name Only Displayed)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  helperText="Only your first name is shown to other members for privacy"
                />
                
                <CustomInput
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  helperText="Used for account recovery and important notifications"
                  rightIcon={
                    <span className="text-xs font-semibold px-2 py-1 rounded whitespace-nowrap" style={{ backgroundColor: '#D1FAE5', color: '#059669' }}>
                      Verified
                    </span>
                  }
                />
                
                <CustomSelect
                  label="Gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </CustomSelect>
                
                <CustomInput
                  label="Date of Birth"
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  helperText="Must be 18+ to use CareKin"
                />
                
                <CustomInput
                  label="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  helperText="Helps connect you with local resources and groups"
                />
                
                <CustomTextarea
                  label="Bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value.slice(0, 150))}
                  rows={3}
                  maxLength={150}
                  showCharCount
                />

                <button 
                  onClick={() => showToast('Profile updated successfully')}
                  className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer whitespace-nowrap active:scale-98 transition-transform"
                  style={{ backgroundColor: '#003F7F' }}
                >
                  Save Changes
                </button>
              </div>
            </div>

            {/* Account Status */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Account Status</h2>
              <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: '#666666' }}>Status</span>
                  <span className="text-sm font-semibold px-2 py-0.5 rounded whitespace-nowrap" style={{ backgroundColor: '#D1FAE5', color: '#059669' }}>Active</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: '#666666' }}>Member Since</span>
                  <span className="text-sm font-semibold" style={{ color: '#1F2937' }}>January 15, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: '#666666' }}>Account ID</span>
                  <span className="text-sm font-mono" style={{ color: '#9CA3AF' }}>CK-2024-8472</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: '#666666' }}>Verification</span>
                  <span className="text-sm font-semibold" style={{ color: '#059669' }}>Email Verified</span>
                </div>
              </div>
            </div>

            {/* MyTracker Data Management */}
            <div>
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>MyTracker Data Management</h2>
              <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
                Manage your mood history, journal entries, and symptom logs. This data is private by default.
              </p>
              <div className="space-y-2">
                <button 
                  onClick={() => setShowExportTracker(true)}
                  className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform"
                  style={{ backgroundColor: '#F9FAFB' }}
                >
                  <div className="flex items-center gap-3">
                    <i className="ri-download-line" style={{ color: '#003F7F', fontSize: '18px' }}></i>
                    <div className="text-left">
                      <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Export MyTracker Data</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Download moods, journals, symptoms</p>
                    </div>
                  </div>
                  <i className="ri-arrow-right-s-line" style={{ color: '#9CA3AF' }}></i>
                </button>
                
                <button 
                  onClick={() => showToast('Backup created successfully')}
                  className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform"
                  style={{ backgroundColor: '#F9FAFB' }}
                >
                  <div className="flex items-center gap-3">
                    <i className="ri-save-line" style={{ color: '#003F7F', fontSize: '18px' }}></i>
                    <div className="text-left">
                      <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Backup MyTracker</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Create secure backup</p>
                    </div>
                  </div>
                  <i className="ri-arrow-right-s-line" style={{ color: '#9CA3AF' }}></i>
                </button>

                <button 
                  onClick={() => setShowDeleteTracker(true)}
                  className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform"
                  style={{ backgroundColor: '#FEE2E2' }}
                >
                  <div className="flex items-center gap-3">
                    <i className="ri-delete-bin-line" style={{ color: '#EF4444', fontSize: '18px' }}></i>
                    <div className="text-left">
                      <p className="text-sm font-medium" style={{ color: '#EF4444' }}>Delete MyTracker Data</p>
                      <p className="text-xs" style={{ color: '#EF4444' }}>Remove specific or all entries</p>
                    </div>
                  </div>
                  <i className="ri-arrow-right-s-line" style={{ color: '#EF4444' }}></i>
                </button>
              </div>
            </div>

            {/* Connected Accounts */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Connected Accounts</h2>
              <p className="text-xs mb-3" style={{ color: '#9CA3AF' }}>
                Manage social connections and sync settings across features
              </p>
              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>No external accounts connected</p>
                <p className="text-xs" style={{ color: '#666666' }}>
                  CareKin keeps your data separate from other platforms for maximum privacy
                </p>
              </div>
            </div>

            {/* Email Preferences */}
            <div>
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>Email Preferences</h2>
              <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
                Control optional email communications. Security alerts are always sent.
              </p>
              <div className="space-y-3">
                <CustomCheckbox
                  label="Marketing emails"
                  description="Platform updates and features"
                  checked={emailPreferences.marketing}
                  onChange={(e) => setEmailPreferences({...emailPreferences, marketing: e.target.checked})}
                />
                <CustomCheckbox
                  label="Research participation"
                  description="Anonymized health research"
                  checked={emailPreferences.research}
                  onChange={(e) => setEmailPreferences({...emailPreferences, research: e.target.checked})}
                />
                <CustomCheckbox
                  label="Feedback requests"
                  description="Help improve CareKin"
                  checked={emailPreferences.feedback}
                  onChange={(e) => setEmailPreferences({...emailPreferences, feedback: e.target.checked})}
                />
              </div>
            </div>

            {/* Account Actions */}
            <div>
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>Account Actions</h2>
              <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
                Manage your account status and access
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => setShowDeactivateAccount(true)}
                  className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform"
                  style={{ border: '2px solid #F59E0B', color: '#F59E0B' }}
                >
                  Temporarily Deactivate Account
                </button>
                <button
                  onClick={() => setShowDeleteAccount(true)}
                  className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform"
                  style={{ border: '2px solid #EF4444', color: '#EF4444' }}
                >
                  Permanently Delete Account
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer text-white whitespace-nowrap active:scale-98 transition-transform"
                  style={{ backgroundColor: '#003F7F' }}
                >
                  Logout
                </button>
                <button
                  onClick={() => setShowLogoutAll(true)}
                  className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform"
                  style={{ border: '2px solid #003F7F', color: '#003F7F' }}
                >
                  Logout All Devices
                </button>
              </div>
            </div>

            {/* Download Your Data */}
            <div>
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>Download Your Data</h2>
              <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
                Request a copy of all your CareKin data including posts, messages, profile, and MyTracker
              </p>
              <button 
                onClick={() => setShowExportData(true)}
                className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform"
                style={{ border: '2px solid #003F7F', color: '#003F7F' }}
              >
                Request Data Export
              </button>
            </div>
          </div>
        )}

        {/* PRIVACY & SECURITY - Continuing in next part due to length */}
        {activeSection === 'privacy' && (
          <div className="px-4 space-y-6">
            {/* Security Score */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold" style={{ color: '#003F7F' }}>Security Score</h2>
                <span className="text-2xl font-bold" style={{ color: securityScore >= 90 ? '#22C55E' : securityScore >= 70 ? '#F59E0B' : '#EF4444' }}>{securityScore}%</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{ width: `${securityScore}%`, backgroundColor: securityScore >= 90 ? '#22C55E' : securityScore >= 70 ? '#F59E0B' : '#EF4444' }}></div>
              </div>
              <p className="text-xs mt-2" style={{ color: '#666666' }}>
                {securityScore >= 90 ? 'Excellent! Your account is very secure.' : securityScore >= 70 ? 'Good security. Enable 2FA for 100%' : 'Consider enabling more security features'}
              </p>
            </div>

            {/* Account Security */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Account Security</h2>
              <div className="space-y-2">
                <button 
                  onClick={() => setShowChangePassword(true)}
                  className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform" 
                  style={{ backgroundColor: '#F9FAFB' }}
                >
                  <div className="flex items-center gap-3">
                    <i className="ri-lock-password-line" style={{ color: '#003F7F', fontSize: '18px' }}></i>
                    <div className="text-left">
                      <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Change Password</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Last changed 45 days ago</p>
                    </div>
                  </div>
                  <i className="ri-arrow-right-s-line" style={{ color: '#9CA3AF' }}></i>
                </button>
                
                <button 
                  onClick={() => setShowSetup2FA(true)}
                  className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform" 
                  style={{ backgroundColor: '#F9FAFB' }}
                >
                  <div className="flex items-center gap-3">
                    <i className="ri-shield-check-line" style={{ color: '#003F7F', fontSize: '18px' }}></i>
                    <div className="text-left">
                      <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Two-Factor Authentication</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Add extra security layer</p>
                    </div>
                  </div>
                  <div className="px-2 py-1 rounded text-xs font-semibold whitespace-nowrap" style={{ backgroundColor: twoFactorAuth ? '#D1FAE5' : '#FEF3C7', color: twoFactorAuth ? '#059669' : '#F59E0B' }}>
                    {twoFactorAuth ? 'Enabled' : 'Setup'}
                  </div>
                </button>

                <label className="flex items-center justify-between p-3 rounded-lg cursor-pointer" style={{ backgroundColor: '#F9FAFB' }}>
                  <div className="flex items-center gap-3">
                    <i className="ri-fingerprint-line" style={{ color: '#003F7F', fontSize: '18px' }}></i>
                    <div className="text-left">
                      <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Biometric Authentication</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Face ID / Fingerprint</p>
                    </div>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${biometricAuth ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setBiometricAuth(!biometricAuth)}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${biometricAuth ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
                
                <button 
                  onClick={() => setShowActiveSessions(true)}
                  className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform" 
                  style={{ backgroundColor: '#F9FAFB' }}
                >
                  <div className="flex items-center gap-3">
                    <i className="ri-device-line" style={{ color: '#003F7F', fontSize: '18px' }}></i>
                    <div className="text-left">
                      <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Active Sessions</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>3 devices logged in</p>
                    </div>
                  </div>
                  <i className="ri-arrow-right-s-line" style={{ color: '#9CA3AF' }}></i>
                </button>
              </div>
            </div>

            {/* Profile Privacy */}
            <div>
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>Profile Privacy</h2>
              <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
                Control who can see your profile across posts, groups, and messages
              </p>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold mb-2 block" style={{ color: '#666666' }}>Who can see your profile?</label>
                  <div className="space-y-2">
                    {[
                      { value: 'everyone', label: 'Everyone on CareKin', desc: 'All members can view' },
                      { value: 'kins', label: 'Only my Kins', desc: 'Connected members only' },
                      { value: 'private', label: 'Only me', desc: 'Completely private' }
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setProfileVisibility(option.value)}
                        className="w-full p-3 rounded-lg cursor-pointer text-left flex items-center gap-3 active:scale-98 transition-transform"
                        style={{
                          backgroundColor: profileVisibility === option.value ? '#E6F2FF' : '#F9FAFB',
                          border: `2px solid ${profileVisibility === option.value ? '#003F7F' : 'transparent'}`
                        }}
                      >
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${profileVisibility === option.value ? 'border-blue-900' : 'border-gray-300'}`}>
                          {profileVisibility === option.value && <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#003F7F' }}></div>}
                        </div>
                        <div>
                          <p className="text-sm font-medium" style={{ color: '#1F2937' }}>{option.label}</p>
                          <p className="text-xs" style={{ color: '#9CA3AF' }}>{option.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold mb-2 block" style={{ color: '#666666' }}>Who can send you Kin requests?</label>
                  <div className="space-y-2">
                    {[
                      { value: 'everyone', label: 'Everyone', desc: 'Any member' },
                      { value: 'kins-of-kins', label: 'Kins of Kins', desc: 'Second-degree connections' },
                      { value: 'no-one', label: 'No one', desc: 'Disable requests' }
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setWhoCanSendRequests(option.value)}
                        className="w-full p-3 rounded-lg cursor-pointer text-left flex items-center gap-3 active:scale-98 transition-transform"
                        style={{
                          backgroundColor: whoCanSendRequests === option.value ? '#E6F2FF' : '#F9FAFB',
                          border: `2px solid ${whoCanSendRequests === option.value ? '#003F7F' : 'transparent'}`
                        }}
                      >
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${whoCanSendRequests === option.value ? 'border-blue-900' : 'border-gray-300'}`}>
                          {whoCanSendRequests === option.value && <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#003F7F' }}></div>}
                        </div>
                        <div>
                          <p className="text-sm font-medium" style={{ color: '#1F2937' }}>{option.label}</p>
                          <p className="text-xs" style={{ color: '#9CA3AF' }}>{option.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Show in groups</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Let group members see your profile</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${showInGroups ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setShowInGroups(!showInGroups)}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${showInGroups ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
                
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Show online status</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Let Kins see when you're active</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${showOnlineStatus ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setShowOnlineStatus(!showOnlineStatus)}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${showOnlineStatus ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
              </div>
            </div>

            {/* Content Privacy */}
            <div>
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>Content Privacy</h2>
              <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
                Control visibility of your posts, comments, and shared content
              </p>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold mb-2 block" style={{ color: '#666666' }}>Default post privacy</label>
                  <div className="space-y-2">
                    {[
                      { value: 'public', label: 'Public', desc: 'Anyone on CareKin' },
                      { value: 'kins', label: 'Kins Only', desc: 'Only your Kins' },
                      { value: 'private', label: 'Private', desc: 'Only you' }
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setDefaultPostPrivacy(option.value)}
                        className="w-full p-3 rounded-lg cursor-pointer text-left flex items-center gap-3 active:scale-98 transition-transform"
                        style={{
                          backgroundColor: defaultPostPrivacy === option.value ? '#E6F2FF' : '#F9FAFB',
                          border: `2px solid ${defaultPostPrivacy === option.value ? '#003F7F' : 'transparent'}`
                        }}
                      >
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${defaultPostPrivacy === option.value ? 'border-blue-900' : 'border-gray-300'}`}>
                          {defaultPostPrivacy === option.value && <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#003F7F' }}></div>}
                        </div>
                        <div>
                          <p className="text-sm font-medium" style={{ color: '#1F2937' }}>{option.label}</p>
                          <p className="text-xs" style={{ color: '#9CA3AF' }}>{option.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Allow post sharing</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Let others share your posts</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${allowSharing ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setAllowSharing(!allowSharing)}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${allowSharing ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
              </div>
            </div>

            {/* Messaging Privacy */}
            <div>
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>Messaging Privacy</h2>
              <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
                All messages are end-to-end encrypted. Control who can contact you.
              </p>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold mb-2 block" style={{ color: '#666666' }}>Who can message you?</label>
                  <div className="space-y-2">
                    {[
                      { value: 'everyone', label: 'Everyone', desc: 'Any member' },
                      { value: 'kins', label: 'Only Kins', desc: 'Connected members' },
                      { value: 'no-one', label: 'No one', desc: 'Disable messages' }
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setWhoCanMessage(option.value)}
                        className="w-full p-3 rounded-lg cursor-pointer text-left flex items-center gap-3 active:scale-98 transition-transform"
                        style={{
                          backgroundColor: whoCanMessage === option.value ? '#E6F2FF' : '#F9FAFB',
                          border: `2px solid ${whoCanMessage === option.value ? '#003F7F' : 'transparent'}`
                        }}
                      >
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${whoCanMessage === option.value ? 'border-blue-900' : 'border-gray-300'}`}>
                          {whoCanMessage === option.value && <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#003F7F' }}></div>}
                        </div>
                        <div>
                          <p className="text-sm font-medium" style={{ color: '#1F2937' }}>{option.label}</p>
                          <p className="text-xs" style={{ color: '#9CA3AF' }}>{option.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Message requests</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Review messages from non-Kins</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${messageRequests ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setMessageRequests(!messageRequests)}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${messageRequests ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
                
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Read receipts</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Let others see when you've read messages</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${readReceipts ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setReadReceipts(!readReceipts)}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${readReceipts ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
              </div>
            </div>

            {/* MyTracker Privacy */}
            <div>
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>MyTracker Privacy</h2>
              <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
                Your health data is private by default. YOU control all sharing.
              </p>
              <div className="bg-green-50 rounded-xl p-4 mb-4">
                <div className="flex items-start gap-3">
                  <i className="ri-shield-check-fill text-xl flex-shrink-0" style={{ color: '#22C55E' }}></i>
                  <div>
                    <p className="text-sm font-semibold mb-1" style={{ color: '#059669' }}>Your Data, Your Choice</p>
                    <p className="text-xs" style={{ color: '#059669' }}>
                      We NEVER share your MyTracker data with anyone—including healthcare providers—unless you explicitly choose to share specific trackers when creating an appointment.
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold mb-2 block" style={{ color: '#666666' }}>MyTracker default privacy</label>
                  <div className="space-y-2">
                    {[
                      { value: 'private', label: 'Private (Recommended)', desc: 'Only you can see' },
                      { value: 'kins', label: 'Kins Only', desc: 'Share with connections' },
                      { value: 'specific', label: 'Specific People', desc: 'Choose who sees' }
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setTrackerPrivacy(option.value)}
                        className="w-full p-3 rounded-lg cursor-pointer text-left flex items-center gap-3 active:scale-98 transition-transform"
                        style={{
                          backgroundColor: trackerPrivacy === option.value ? '#E6F2FF' : '#F9FAFB',
                          border: `2px solid ${trackerPrivacy === option.value ? '#003F7F' : 'transparent'}`
                        }}
                      >
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${trackerPrivacy === option.value ? 'border-blue-900' : 'border-gray-300'}`}>
                          {trackerPrivacy === option.value && <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#003F7F' }}></div>}
                        </div>
                        <div>
                          <p className="text-sm font-medium" style={{ color: '#1F2937' }}>{option.label}</p>
                          <p className="text-xs" style={{ color: '#9CA3AF' }}>{option.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold mb-2 block" style={{ color: '#666666' }}>Healthcare provider sharing</label>
                  <div className="bg-blue-50 rounded-lg p-3 mb-2">
                    <p className="text-xs" style={{ color: '#666666' }}>
                      When you create an appointment, you'll be prompted to choose whether to share specific MyTracker data with your healthcare provider. You select exactly which moods, symptoms, or journal entries to share—or you can skip sharing entirely. We NEVER share your data automatically.
                    </p>
                  </div>
                  <div className="space-y-2">
                    {[
                      { value: 'none', label: 'Never Share (Default)', desc: 'Always ask per appointment' },
                      { value: 'ask', label: 'Ask Each Time', desc: 'Prompt for every appointment' },
                      { value: 'selected', label: 'Share Selected Only', desc: 'Choose specific trackers' }
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setTrackerSharing(option.value)}
                        className="w-full p-3 rounded-lg cursor-pointer text-left flex items-center gap-3 active:scale-98 transition-transform"
                        style={{
                          backgroundColor: trackerSharing === option.value ? '#E6F2FF' : '#F9FAFB',
                          border: `2px solid ${trackerSharing === option.value ? '#003F7F' : 'transparent'}`
                        }}
                      >
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${trackerSharing === option.value ? 'border-blue-900' : 'border-gray-300'}`}>
                          {trackerSharing === option.value && <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#003F7F' }}></div>}
                        </div>
                        <div>
                          <p className="text-sm font-medium" style={{ color: '#1F2937' }}>{option.label}</p>
                          <p className="text-xs" style={{ color: '#9CA3AF' }}>{option.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Blocked Members */}
            <div>
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>Blocked Members</h2>
              <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
                Blocked members can't see your posts, messages, groups, or MyTracker shares
              </p>
              <button 
                onClick={() => setShowBlockedMembers(true)}
                className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform" 
                style={{ backgroundColor: '#F9FAFB' }}
              >
                <div className="flex items-center gap-3">
                  <i className="ri-user-forbid-line" style={{ color: '#EF4444', fontSize: '18px' }}></i>
                  <div className="text-left">
                    <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Manage Blocked Members</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>{blockedMembers.length} members blocked</p>
                  </div>
                </div>
                <i className="ri-arrow-right-s-line" style={{ color: '#9CA3AF' }}></i>
              </button>
            </div>

            {/* Data Encryption */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Data Encryption</h2>
              <div className="bg-green-50 rounded-xl p-4">
                <div className="space-y-2">
                  {[
                    'End-to-end encryption for messages',
                    'Encrypted data storage (MyTracker, posts, profile)',
                    'Secure data transmission (TLS/SSL)',
                    'Regular security audits',
                    'Hosted on secure VPS AG servers'
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <i className="ri-shield-check-fill" style={{ color: '#22C55E', fontSize: '16px' }}></i>
                      <span className="text-xs" style={{ color: '#059669' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Always-Active Protections */}
            <div className="bg-blue-50 rounded-xl p-4">
              <h3 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Always-Active Protections</h3>
              <div className="space-y-2">
                {[
                  'Screenshot protection across all features',
                  'First names only display',
                  'No phone number collection',
                  'Kenya Data Protection Act compliant',
                  'Kenya Digital Health Act compliant'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <i className="ri-checkbox-circle-fill" style={{ color: '#003F7F', fontSize: '16px' }}></i>
                    <span className="text-xs" style={{ color: '#003F7F' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* NOTIFICATIONS */}
        {activeSection === 'notifications' && (
          <div className="px-4 space-y-6">
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-xs" style={{ color: '#666666' }}>
                Customize notifications for posts, groups, messages, MyTracker, and more. Critical security alerts are always sent.
              </p>
            </div>

            {/* Push Notifications */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Push Notifications</h2>
              
              {/* Community Activity */}
              <div className="mb-4">
                <h3 className="text-sm font-semibold mb-3" style={{ color: '#666666' }}>Community Activity</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Kin requests</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>New connection requests</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.kinRequests ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, kinRequests: !pushNotifications.kinRequests})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.kinRequests ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Kin accepted</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Request accepted</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.kinAccepted ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, kinAccepted: !pushNotifications.kinAccepted})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.kinAccepted ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>New followers</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Someone followed you</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.newFollowers ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, newFollowers: !pushNotifications.newFollowers})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.newFollowers ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Mood updates from Kins</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>When Kins share moods</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.moodUpdates ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, moodUpdates: !pushNotifications.moodUpdates})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.moodUpdates ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Posts & Interactions */}
              <div className="mb-4">
                <h3 className="text-sm font-semibold mb-3" style={{ color: '#666666' }}>Posts & Interactions</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Comments on your posts</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>New comments</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.postComments ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, postComments: !pushNotifications.postComments})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.postComments ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Mentions</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Tagged in posts/comments</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.postMentions ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, postMentions: !pushNotifications.postMentions})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.postMentions ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Reactions</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Likes and reactions</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.postReactions ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, postReactions: !pushNotifications.postReactions})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.postReactions ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Replies to comments</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Comment replies</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.commentReplies ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, commentReplies: !pushNotifications.commentReplies})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.commentReplies ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Groups */}
              <div className="mb-4">
                <h3 className="text-sm font-semibold mb-3" style={{ color: '#666666' }}>Groups</h3>
                <div className="space-y-3">
                  <div>
                    <label className="flex items-center justify-between cursor-pointer mb-2">
                      <div>
                        <p className="text-sm" style={{ color: '#1F2937' }}>New group posts</p>
                        <p className="text-xs" style={{ color: '#9CA3AF' }}>Posts in your groups</p>
                      </div>
                      <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.groupPosts ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, groupPosts: !pushNotifications.groupPosts})}>
                        <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.groupPosts ? 'ml-6' : 'ml-1'}`}></div>
                      </div>
                    </label>
                    {pushNotifications.groupPosts && (
                      <select
                        value={groupPostFrequency}
                        onChange={(e) => setGroupPostFrequency(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg text-sm cursor-pointer"
                        style={{ backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', color: '#1F2937' }}
                      >
                        <option value="instant">Instant</option>
                        <option value="hourly">Hourly digest</option>
                        <option value="daily">Daily digest</option>
                      </select>
                    )}
                  </div>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Group invitations</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Invited to join groups</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.groupInvites ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, groupInvites: !pushNotifications.groupInvites})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.groupInvites ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Announcements</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Important group updates</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.groupAnnouncements ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, groupAnnouncements: !pushNotifications.groupAnnouncements})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.groupAnnouncements ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Messages */}
              <div className="mb-4">
                <h3 className="text-sm font-semibold mb-3" style={{ color: '#666666' }}>Messages</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>New messages</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Private conversations</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.newMessages ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, newMessages: !pushNotifications.newMessages})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.newMessages ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Message requests</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>From non-Kins</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.messageRequests ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, messageRequests: !pushNotifications.messageRequests})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.messageRequests ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Message reactions</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Emoji reactions</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.messageReactions ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, messageReactions: !pushNotifications.messageReactions})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.messageReactions ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                </div>
              </div>

              {/* MyTracker */}
              <div className="mb-4">
                <h3 className="text-sm font-semibold mb-3" style={{ color: '#666666' }}>MyTracker</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Mood check-in reminders</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Daily mood tracking</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.trackerReminders ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, trackerReminders: !pushNotifications.trackerReminders})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.trackerReminders ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Journal reminders</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Daily journal prompts</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.journalReminders ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, journalReminders: !pushNotifications.journalReminders})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.journalReminders ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Symptom alerts</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Pattern detection alerts</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.symptomAlerts ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, symptomAlerts: !pushNotifications.symptomAlerts})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.symptomAlerts ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Medication reminders</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Medication schedule alerts</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.medicationReminders ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, medicationReminders: !pushNotifications.medicationReminders})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.medicationReminders ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Pattern insights</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Health pattern notifications</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.trackerInsights ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, trackerInsights: !pushNotifications.trackerInsights})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.trackerInsights ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Milestone achievements</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Tracking milestones</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.trackerMilestones ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, trackerMilestones: !pushNotifications.trackerMilestones})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.trackerMilestones ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Appointments */}
              <div className="mb-4">
                <h3 className="text-sm font-semibold mb-3" style={{ color: '#666666' }}>Appointments</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Appointment reminders</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Upcoming appointment alerts</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.appointmentReminders ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, appointmentReminders: !pushNotifications.appointmentReminders})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.appointmentReminders ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Appointment confirmations</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Booking confirmations</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.appointmentConfirmations ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, appointmentConfirmations: !pushNotifications.appointmentConfirmations})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.appointmentConfirmations ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Marketplace */}
              <div className="mb-4">
                <h3 className="text-sm font-semibold mb-3" style={{ color: '#666666' }}>Marketplace</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Order updates</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Order status changes</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.marketplaceOrders ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, marketplaceOrders: !pushNotifications.marketplaceOrders})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.marketplaceOrders ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Marketplace messages</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Seller/buyer messages</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.marketplaceMessages ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, marketplaceMessages: !pushNotifications.marketplaceMessages})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.marketplaceMessages ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Moderation & Platform */}
              <div>
                <h3 className="text-sm font-semibold mb-3" style={{ color: '#666666' }}>Moderation & Platform</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Moderation alerts</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>If you're a group moderator</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.moderationAlerts ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, moderationAlerts: !pushNotifications.moderationAlerts})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.moderationAlerts ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm" style={{ color: '#1F2937' }}>Sponsored content interactions</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Healthcare provider responses</p>
                    </div>
                    <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${pushNotifications.sponsoredContent ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setPushNotifications({...pushNotifications, sponsoredContent: !pushNotifications.sponsoredContent})}>
                      <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${pushNotifications.sponsoredContent ? 'ml-6' : 'ml-1'}`}></div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Email Notifications */}
            <div>
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>Email Notifications</h2>
              <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
                Security alerts are mandatory. All other emails are optional.
              </p>
              <div className="space-y-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Security alerts</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Login attempts, password changes (Required)</p>
                  </div>
                  <div className="px-2 py-1 rounded text-xs font-semibold whitespace-nowrap" style={{ backgroundColor: '#D1FAE5', color: '#059669' }}>Always On</div>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm" style={{ color: '#1F2937' }}>Weekly community digest</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Summary of posts, groups, activity</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${emailNotifications.weeklyDigest ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setEmailNotifications({...emailNotifications, weeklyDigest: !emailNotifications.weeklyDigest})}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${emailNotifications.weeklyDigest ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm" style={{ color: '#1F2937' }}>MyTracker weekly summary</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Mood, journal, symptom insights</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${emailNotifications.trackerSummary ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setEmailNotifications({...emailNotifications, trackerSummary: !emailNotifications.trackerSummary})}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${emailNotifications.trackerSummary ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm" style={{ color: '#1F2937' }}>Monthly digest</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Monthly highlights</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${emailNotifications.monthlyDigest ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setEmailNotifications({...emailNotifications, monthlyDigest: !emailNotifications.monthlyDigest})}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${emailNotifications.monthlyDigest ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm" style={{ color: '#1F2937' }}>Platform updates</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>New features and changes (Important)</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${emailNotifications.platformUpdates ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setEmailNotifications({...emailNotifications, platformUpdates: !emailNotifications.platformUpdates})}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${emailNotifications.platformUpdates ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm" style={{ color: '#1F2937' }}>Healthcare provider content</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Relevant health resources</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${emailNotifications.providerContent ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setEmailNotifications({...emailNotifications, providerContent: !emailNotifications.providerContent})}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${emailNotifications.providerContent ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm" style={{ color: '#1F2937' }}>Community guideline updates</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Policy changes</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${emailNotifications.guidelineUpdates ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setEmailNotifications({...emailNotifications, guidelineUpdates: !emailNotifications.guidelineUpdates})}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${emailNotifications.guidelineUpdates ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm" style={{ color: '#1F2937' }}>Support tips</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Helpful guides and tutorials</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${emailNotifications.supportTips ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setEmailNotifications({...emailNotifications, supportTips: !emailNotifications.supportTips})}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${emailNotifications.supportTips ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm" style={{ color: '#1F2937' }}>Unread message summaries</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Daily unread message digest</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${emailNotifications.unreadMessages ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setEmailNotifications({...emailNotifications, unreadMessages: !emailNotifications.unreadMessages})}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${emailNotifications.unreadMessages ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm" style={{ color: '#1F2937' }}>Marketing communications</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Promotional emails (opt-out anytime)</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${emailNotifications.marketing ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setEmailNotifications({...emailNotifications, marketing: !emailNotifications.marketing})}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${emailNotifications.marketing ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
              </div>
            </div>

            {/* SMS Notifications */}
            <div>
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>SMS Notifications</h2>
              <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
                We don't collect phone numbers. SMS is only for critical security if you provide one.
              </p>
              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>No phone number on file</p>
                <p className="text-xs" style={{ color: '#666666' }}>
                  CareKin doesn't require phone numbers for privacy. If you add one, we'll only use it for critical security alerts.
                </p>
              </div>
            </div>

            {/* Provider Content Frequency */}
            <div>
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>Healthcare Provider Content Frequency</h2>
              <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
                Control how often you see sponsored healthcare content in your feed
              </p>
              <select
                value={providerContentFrequency}
                onChange={(e) => setProviderContentFrequency(e.target.value)}
                className="w-full px-4 py-3 rounded-lg text-sm cursor-pointer"
                style={{ backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', color: '#1F2937' }}
              >
                <option value="realtime">Real-time (as posted)</option>
                <option value="daily">Daily digest</option>
                <option value="weekly">Weekly digest</option>
                <option value="never">Never show</option>
              </select>
            </div>

            {/* Do Not Disturb */}
            <div>
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>Do Not Disturb</h2>
              <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
                Silence all notifications except critical security alerts during specific hours
              </p>
              <label className="flex items-center justify-between cursor-pointer mb-3">
                <span className="text-sm" style={{ color: '#1F2937' }}>Enable Do Not Disturb</span>
                <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${doNotDisturb ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setDoNotDisturb(!doNotDisturb)}>
                  <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${doNotDisturb ? 'ml-6' : 'ml-1'}`}></div>
                </div>
              </label>
              {doNotDisturb && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold mb-1.5 block" style={{ color: '#666666' }}>From</label>
                    <input
                      type="time"
                      value={dndStart}
                      onChange={(e) => setDndStart(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg text-sm"
                      style={{ backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', color: '#1F2937' }}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold mb-1.5 block" style={{ color: '#666666' }}>To</label>
                    <input
                      type="time"
                      value={dndEnd}
                      onChange={(e) => setDndEnd(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg text-sm"
                      style={{ backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', color: '#1F2937' }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Notification Channels */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Notification Channels</h2>
              <div className="space-y-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm" style={{ color: '#1F2937' }}>Sound</span>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${notificationSound ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setNotificationSound(!notificationSound)}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${notificationSound ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm" style={{ color: '#1F2937' }}>Vibration</span>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${notificationVibration ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setNotificationVibration(!notificationVibration)}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${notificationVibration ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm" style={{ color: '#1F2937' }}>Badge count</span>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${notificationBadge ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setNotificationBadge(!notificationBadge)}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${notificationBadge ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-3">
              <button onClick={() => setShowPauseNotifications(true)} className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ border: '2px solid #F59E0B', color: '#F59E0B' }}>
                Pause All Notifications
              </button>
              <button 
                onClick={() => {
                  setPushNotifications({
                    kinRequests: true,
                    kinAccepted: true,
                    newFollowers: true,
                    moodUpdates: true,
                    postComments: true,
                    postMentions: true,
                    postReactions: true,
                    commentReplies: true,
                    groupPosts: true,
                    groupInvites: true,
                    groupAnnouncements: true,
                    newMessages: true,
                    messageRequests: true,
                    messageReactions: true,
                    trackerReminders: true,
                    trackerInsights: true,
                    trackerMilestones: true,
                    medicationReminders: true,
                    symptomAlerts: true,
                    journalReminders: true,
                    appointmentReminders: true,
                    appointmentConfirmations: true,
                    moderationAlerts: true,
                    sponsoredContent: false,
                    marketplaceOrders: true,
                    marketplaceMessages: true
                  });
                  showToast('Reset to default settings');
                }}
                className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform" 
                style={{ border: '2px solid #9CA3AF', color: '#9CA3AF' }}
              >
                Reset to Defaults
              </button>
            </div>
          </div>
        )}

        {/* APPEARANCE */}
        {activeSection === 'appearance' && (
          <div className="px-4 space-y-6">
            {/* Theme Selection */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Theme</h2>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'light', label: 'Light', icon: 'ri-sun-line' },
                  { value: 'dark', label: 'Dark', icon: 'ri-moon-line' },
                  { value: 'system', label: 'System', icon: 'ri-computer-line' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setTheme(option.value);
                      showToast(`Theme changed to ${option.label}`);
                    }}
                    className="p-4 rounded-xl cursor-pointer active:scale-95 transition-transform"
                    style={{
                      backgroundColor: theme === option.value ? '#E6F2FF' : '#F9FAFB',
                      border: `2px solid ${theme === option.value ? '#003F7F' : 'transparent'}`
                    }}
                  >
                    <i className={option.icon} style={{ color: '#003F7F', fontSize: '24px' }}></i>
                    <p className="text-xs font-semibold mt-2" style={{ color: '#1F2937' }}>{option.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Font Size */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Font Size</h2>
              <div className="bg-gray-50 rounded-xl p-4 mb-3">
                <p className="text-center mb-2" style={{ fontSize: `${fontSize}px`, color: '#1F2937' }}>
                  Preview text at {fontSize}px
                </p>
              </div>
              <CustomRange
                min={12}
                max={20}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                leftLabel="Small (12px)"
                rightLabel="Large (20px)"
                valueFormatter={(val) => `${val}px`}
              />
            </div>

            {/* Display Density */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Display Density</h2>
              <div className="space-y-2">
                {[
                  { value: 'compact', label: 'Compact', desc: 'More content, less spacing' },
                  { value: 'comfortable', label: 'Comfortable', desc: 'Balanced spacing' },
                  { value: 'spacious', label: 'Spacious', desc: 'More spacing, easier to read' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setDisplayDensity(option.value);
                      showToast(`Display density: ${option.label}`);
                    }}
                    className="w-full p-3 rounded-lg cursor-pointer text-left flex items-center gap-3 active:scale-98 transition-transform"
                    style={{
                      backgroundColor: displayDensity === option.value ? '#E6F2FF' : '#F9FAFB',
                      border: `2px solid ${displayDensity === option.value ? '#003F7F' : 'transparent'}`
                    }}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${displayDensity === option.value ? 'border-blue-900' : 'border-gray-300'}`}>
                      {displayDensity === option.value && <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#003F7F' }}></div>}
                    </div>
                    <div>
                      <p className="text-sm font-medium" style={{ color: '#1F2937' }}>{option.label}</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>{option.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Media Preferences */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Media Preferences</h2>
              <div className="space-y-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Auto-play videos</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Videos play automatically in feed</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${autoPlayVideos ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setAutoPlayVideos(!autoPlayVideos)}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${autoPlayVideos ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Auto-play GIFs</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Animated images play automatically</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${autoPlayGifs ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setAutoPlayGifs(!autoPlayGifs)}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${autoPlayGifs ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
              </div>
            </div>

            {/* Accessibility */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Accessibility</h2>
              <div className="space-y-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Reduce motion</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Minimize animations</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${reduceMotion ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setReduceMotion(!reduceMotion)}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${reduceMotion ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#1F2937' }}>High contrast</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Increase text visibility</p>
                  </div>
                  <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${highContrast ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => setHighContrast(!highContrast)}>
                    <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${highContrast ? 'ml-6' : 'ml-1'}`}></div>
                  </div>
                </label>
              </div>
            </div>

            {/* Reset */}
            <button 
              onClick={() => {
                setTheme('light');
                setFontSize(16);
                setDisplayDensity('comfortable');
                setAutoPlayVideos(true);
                setAutoPlayGifs(true);
                setReduceMotion(false);
                setHighContrast(false);
                showToast('Reset to default appearance');
              }}
              className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform" 
              style={{ border: '2px solid #9CA3AF', color: '#9CA3AF' }}
            >
              Reset to Defaults
            </button>
          </div>
        )}

        {/* DATA & PRIVACY */}
        {activeSection === 'data' && (
          <div className="px-4 space-y-6">
            {/* Introduction */}
            <div className="bg-blue-50 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <i className="ri-shield-check-line text-xl flex-shrink-0" style={{ color: '#003F7F' }}></i>
                <div>
                  <p className="text-sm font-semibold mb-1" style={{ color: '#003F7F' }}>Your Data Rights</p>
                  <p className="text-xs" style={{ color: '#666666' }}>
                    Under the Kenya Data Protection Act, 2019, you have full control over your personal information. We're committed to transparency and protecting your privacy.
                  </p>
                </div>
              </div>
            </div>

            {/* What Information We Collect */}
            <div>
              <button
                onClick={() => toggleExpanded('collect')}
                className="w-full flex items-center justify-between p-4 rounded-xl cursor-pointer active:scale-98 transition-transform"
                style={{ backgroundColor: '#F9FAFB' }}
              >
                <div className="flex items-center gap-3">
                  <i className="ri-database-2-line" style={{ color: '#003F7F', fontSize: '20px' }}></i>
                  <h2 className="text-base font-bold text-left" style={{ color: '#003F7F' }}>What Information We Collect</h2>
                </div>
                <i className={`ri-arrow-${expandedItems.has('collect') ? 'up' : 'down'}-s-line text-xl`} style={{ color: '#9CA3AF' }}></i>
              </button>
              {expandedItems.has('collect') && (
                <div className="mt-3 px-4 space-y-4">
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Profile Information</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>First name (only first name displayed to others)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Email address (for account recovery and notifications)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Date of birth (age verification - must be 18+)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Gender (optional)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Location (optional, helps connect with local resources)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Bio (optional)</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Content You Create</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Posts, comments, and reactions</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Messages (end-to-end encrypted)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Group memberships and participation</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Photos and media you share</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>MyTracker Health Data (Consumer Health Data)</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Mood check-ins and patterns</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Symptom logs and tracking</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Journal entries (private by default)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Health insights and milestones</span>
                      </li>
                    </ul>
                    <div className="bg-green-50 rounded-lg p-3 mt-2">
                      <p className="text-xs" style={{ color: '#059669' }}>
                        <strong>Protected under Kenya Digital Health Act, Act No. 15 of 2023:</strong> Your MyTracker data is classified as consumer health data and receives enhanced privacy protections. We NEVER share this data without your explicit consent.
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Usage Information</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Features you use (posts, groups, messages, MyTracker)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Content you interact with (likes, comments, shares)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Time spent on platform</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Device information (type, OS, browser)</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>What We DON'T Collect</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#059669' }}>
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>Phone numbers (not required or collected)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#059669' }}>
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>Full names (only first names displayed)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#059669' }}>
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>Medical records or diagnoses (you control what you share)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#059669' }}>
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>Precise location tracking</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* How We Use Your Information */}
            <div>
              <button
                onClick={() => toggleExpanded('use')}
                className="w-full flex items-center justify-between p-4 rounded-xl cursor-pointer active:scale-98 transition-transform"
                style={{ backgroundColor: '#F9FAFB' }}
              >
                <div className="flex items-center gap-3">
                  <i className="ri-settings-3-line" style={{ color: '#003F7F', fontSize: '20px' }}></i>
                  <h2 className="text-base font-bold text-left" style={{ color: '#003F7F' }}>How We Use Your Information</h2>
                </div>
                <i className={`ri-arrow-${expandedItems.has('use') ? 'up' : 'down'}-s-line text-xl`} style={{ color: '#9CA3AF' }}></i>
              </button>
              {expandedItems.has('use') && (
                <div className="mt-3 px-4 space-y-4">
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>To Provide CareKin Services</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Create and maintain your account</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Enable posting, messaging, and group participation</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Provide MyTracker mood, symptom, and journal features</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Connect you with Kins and support groups</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>To Personalize Your Experience</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Suggest relevant groups based on your interests (inferred from group memberships, MyTracker patterns, content interactions)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Show healthcare provider content relevant to your health interests</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Provide MyTracker insights and pattern recognition</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Recommend Kins with similar experiences</span>
                      </li>
                    </ul>
                    <div className="bg-blue-50 rounded-lg p-3 mt-2">
                      <p className="text-xs" style={{ color: '#003F7F' }}>
                        <strong>Health Interest Inference:</strong> We infer (not explicitly collect) health interests from multiple sources: groups you join, MyTracker patterns, content you interact with, and posts you engage with. You can opt out of personalized content in Privacy & Security settings.
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>To Keep CareKin Safe</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Detect and prevent spam, abuse, and harmful content</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Enforce Community Guidelines</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Verify accounts and prevent fraud</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Respond to legal requests when required</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>To Improve CareKin</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Analyze aggregated usage patterns (never individual data)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Test new features and improvements</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Fix bugs and technical issues</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Conduct anonymized research (opt-in only)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* How We Share Information */}
            <div>
              <button
                onClick={() => toggleExpanded('share')}
                className="w-full flex items-center justify-between p-4 rounded-xl cursor-pointer active:scale-98 transition-transform"
                style={{ backgroundColor: '#F9FAFB' }}
              >
                <div className="flex items-center gap-3">
                  <i className="ri-share-line" style={{ color: '#003F7F', fontSize: '20px' }}></i>
                  <h2 className="text-base font-bold text-left" style={{ color: '#003F7F' }}>How We Share Information</h2>
                </div>
                <i className={`ri-arrow-${expandedItems.has('share') ? 'up' : 'down'}-s-line text-xl`} style={{ color: '#9CA3AF' }}></i>
              </button>
              {expandedItems.has('share') && (
                <div className="mt-3 px-4 space-y-4">
                  <div className="bg-green-50 rounded-xl p-4">
                    <p className="text-sm font-semibold mb-2" style={{ color: '#059669' }}>We DO NOT Sell Your Personal Data</p>
                    <p className="text-xs" style={{ color: '#059669' }}>
                      CareKin never sells your personal information to third parties. Your health data, posts, messages, and MyTracker information are NEVER sold.
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>With Other Members (Based on Your Settings)</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Profile information (first name, bio, location if you choose)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Posts and comments (based on privacy settings)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Group memberships (if you enable visibility)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Mood updates (only if you choose to share)</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>With Healthcare Providers (Only with Your Explicit Consent)</p>
                    <div className="bg-blue-50 rounded-lg p-3 mb-2">
                      <p className="text-xs" style={{ color: '#003F7F' }}>
                        <strong>MyTracker Sharing:</strong> When you create an appointment, you'll be prompted to choose whether to share specific MyTracker data with your healthcare provider. You select exactly which moods, symptoms, or journal entries to share—or you can skip sharing entirely. We NEVER share your data automatically.
                      </p>
                    </div>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Only specific MyTracker entries you select</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Only for the specific appointment you created</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>You can revoke access at any time</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>With Healthcare Providers (Sponsored Content)</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Aggregated, anonymized targeting data only (e.g., "members interested in diabetes support")</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>NEVER individual personal data or MyTracker information</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>You can opt out of personalized provider content anytime</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>With Service Providers</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>VPS AG (hosting provider - secure servers)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Email service providers (for notifications)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Analytics providers (aggregated data only)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>All providers sign strict data protection agreements</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>For Legal Reasons</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>When required by Kenyan law</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>To respond to valid legal requests</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>To protect safety and prevent harm</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Personalized Healthcare Provider Content */}
            <div>
              <button
                onClick={() => toggleExpanded('provider')}
                className="w-full flex items-center justify-between p-4 rounded-xl cursor-pointer active:scale-98 transition-transform"
                style={{ backgroundColor: '#F9FAFB' }}
              >
                <div className="flex items-center gap-3">
                  <i className="ri-hospital-line" style={{ color: '#003F7F', fontSize: '20px' }}></i>
                  <h2 className="text-base font-bold text-left" style={{ color: '#003F7F' }}>Personalized Healthcare Provider Content</h2>
                </div>
                <i className={`ri-arrow-${expandedItems.has('provider') ? 'up' : 'down'}-s-line text-xl`} style={{ color: '#9CA3AF' }}></i>
              </button>
              {expandedItems.has('provider') && (
                <div className="mt-3 px-4 space-y-4">
                  <p className="text-xs" style={{ color: '#666666' }}>
                    CareKin shows sponsored content from verified healthcare providers (hospitals, clinics, specialists) to help you discover relevant health resources and services.
                  </p>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>How Targeting Works</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Based on health interests inferred from groups you join, MyTracker patterns, and content interactions</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Providers receive aggregated categories only (e.g., "members interested in diabetes support")</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Providers NEVER see your personal data, MyTracker information, or individual identity</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>All sponsored content is clearly labeled</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Your Control</p>
                    <label className="flex items-center justify-between cursor-pointer p-3 rounded-lg" style={{ backgroundColor: '#F9FAFB' }}>
                      <div>
                        <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Enable personalized provider content</p>
                        <p className="text-xs" style={{ color: '#9CA3AF' }}>See relevant health resources</p>
                      </div>
                      <div className={`w-12 h-7 rounded-full transition-colors cursor-pointer ${personalizedContent ? 'bg-blue-900' : 'bg-gray-300'}`} onClick={() => {
                        setPersonalizedContent(!personalizedContent);
                        showToast(personalizedContent ? 'Personalized content disabled' : 'Personalized content enabled');
                      }}>
                        <div className={`w-5 h-5 bg-white rounded-full mt-1 transition-transform ${personalizedContent ? 'ml-6' : 'ml-1'}`}></div>
                      </div>
                    </label>
                    <p className="text-xs mt-2" style={{ color: '#9CA3AF' }}>
                      When disabled, you'll see generic healthcare content not tailored to your interests.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Data Security */}
            <div>
              <button
                onClick={() => toggleExpanded('security')}
                className="w-full flex items-center justify-between p-4 rounded-xl cursor-pointer active:scale-98 transition-transform"
                style={{ backgroundColor: '#F9FAFB' }}
              >
                <div className="flex items-center gap-3">
                  <i className="ri-lock-line" style={{ color: '#003F7F', fontSize: '20px' }}></i>
                  <h2 className="text-base font-bold text-left" style={{ color: '#003F7F' }}>Data Security</h2>
                </div>
                <i className={`ri-arrow-${expandedItems.has('security') ? 'up' : 'down'}-s-line text-xl`} style={{ color: '#9CA3AF' }}></i>
              </button>
              {expandedItems.has('security') && (
                <div className="mt-3 px-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <i className="ri-shield-check-fill text-lg flex-shrink-0" style={{ color: '#22C55E' }}></i>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>End-to-end encryption</p>
                      <p className="text-xs" style={{ color: '#666666' }}>All messages are encrypted - only you and recipients can read them</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-shield-check-fill text-lg flex-shrink-0" style={{ color: '#22C55E' }}></i>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>Encrypted data storage</p>
                      <p className="text-xs" style={{ color: '#666666' }}>MyTracker, posts, and profile data encrypted at rest</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-shield-check-fill text-lg flex-shrink-0" style={{ color: '#22C55E' }}></i>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>Secure transmission</p>
                      <p className="text-xs" style={{ color: '#666666' }}>TLS/SSL encryption for all data transfers</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-shield-check-fill text-lg flex-shrink-0" style={{ color: '#22C55E' }}></i>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>Regular security audits</p>
                      <p className="text-xs" style={{ color: '#666666' }}>Third-party security assessments and penetration testing</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-shield-check-fill text-lg flex-shrink-0" style={{ color: '#22C55E' }}></i>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>Secure hosting</p>
                      <p className="text-xs" style={{ color: '#666666' }}>Data hosted on VPS AG secure servers with strict access controls</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-shield-check-fill text-lg flex-shrink-0" style={{ color: '#22C55E' }}></i>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>Screenshot protection</p>
                      <p className="text-xs" style={{ color: '#666666' }}>Prevents screenshots across all features for privacy</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Data Retention */}
            <div>
              <button
                onClick={() => toggleExpanded('retention')}
                className="w-full flex items-center justify-between p-4 rounded-xl cursor-pointer active:scale-98 transition-transform"
                style={{ backgroundColor: '#F9FAFB' }}
              >
                <div className="flex items-center gap-3">
                  <i className="ri-time-line" style={{ color: '#003F7F', fontSize: '20px' }}></i>
                  <h2 className="text-base font-bold text-left" style={{ color: '#003F7F' }}>Data Retention</h2>
                </div>
                <i className={`ri-arrow-${expandedItems.has('retention') ? 'up' : 'down'}-s-line text-xl`} style={{ color: '#9CA3AF' }}></i>
              </button>
              {expandedItems.has('retention') && (
                <div className="mt-3 px-4 space-y-4">
                  <p className="text-xs" style={{ color: '#666666' }}>
                    We retain your data only as long as necessary to provide CareKin services and comply with legal obligations.
                  </p>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Active Account Data</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Profile, posts, messages, groups: Retained while account is active</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>MyTracker data: Retained for health tracking insights (you can delete anytime)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Usage analytics: Aggregated and anonymized after 90 days</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Account Deletion</p>
                    <div className="bg-yellow-50 rounded-lg p-3 mb-2">
                      <p className="text-xs" style={{ color: '#F59E0B' }}>
                        <strong>90-Day Deletion Timeline:</strong> When you delete your account, all personal data (profile, posts, messages, MyTracker) is permanently removed within 90 days. Some anonymized data may be retained for legal compliance.
                      </p>
                    </div>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Days 1-30: Account deactivated, data hidden from others</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Days 31-90: Data permanently deleted from all systems</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Backup systems: Purged within 90 days</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Legal Retention</p>
                    <ul className="space-y-1">
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Financial records: 7 years (Kenyan law requirement)</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Legal dispute data: Until resolution</span>
                      </li>
                      <li className="text-xs flex items-start gap-2" style={{ color: '#666666' }}>
                        <span className="text-blue-900 mt-0.5">•</span>
                        <span>Safety/abuse reports: As required by law</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Your Rights */}
            <div>
              <button
                onClick={() => toggleExpanded('rights')}
                className="w-full flex items-center justify-between p-4 rounded-xl cursor-pointer active:scale-98 transition-transform"
                style={{ backgroundColor: '#F9FAFB' }}
              >
                <div className="flex items-center gap-3">
                  <i className="ri-user-star-line" style={{ color: '#003F7F', fontSize: '20px' }}></i>
                  <h2 className="text-base font-bold text-left" style={{ color: '#003F7F' }}>Your Rights Under Kenya Data Protection Act</h2>
                </div>
                <i className={`ri-arrow-${expandedItems.has('rights') ? 'up' : 'down'}-s-line text-xl`} style={{ color: '#9CA3AF' }}></i>
              </button>
              {expandedItems.has('rights') && (
                <div className="mt-3 px-4 space-y-4">
                  <div className="bg-blue-50 rounded-xl p-4">
                    <p className="text-xs" style={{ color: '#003F7F' }}>
                      Under the Kenya Data Protection Act, 2019, you have comprehensive rights over your personal data. CareKin is committed to honoring these rights.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <i className="ri-eye-line text-lg flex-shrink-0" style={{ color: '#003F7F' }}></i>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>Right to Access</p>
                        <p className="text-xs mb-2" style={{ color: '#666666' }}>Request a copy of all your personal data</p>
                        <button 
                          onClick={() => setShowExportData(true)}
                          className="text-xs font-semibold cursor-pointer whitespace-nowrap" 
                          style={{ color: '#003F7F' }}
                        >
                          Download Your Data →
                        </button>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <i className="ri-edit-line text-lg flex-shrink-0" style={{ color: '#003F7F' }}></i>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>Right to Rectification</p>
                        <p className="text-xs mb-2" style={{ color: '#666666' }}>Correct inaccurate or incomplete data</p>
                        <button 
                          onClick={() => setActiveSection('account')}
                          className="text-xs font-semibold cursor-pointer whitespace-nowrap" 
                          style={{ color: '#003F7F' }}
                        >
                          Edit Profile →
                        </button>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <i className="ri-delete-bin-line text-lg flex-shrink-0" style={{ color: '#003F7F' }}></i>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>Right to Erasure</p>
                        <p className="text-xs mb-2" style={{ color: '#666666' }}>Delete your account and all associated data</p>
                        <button 
                          onClick={() => setShowDeleteAccount(true)}
                          className="text-xs font-semibold cursor-pointer whitespace-nowrap" 
                          style={{ color: '#EF4444' }}
                        >
                          Delete Account →
                        </button>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <i className="ri-forbid-line text-lg flex-shrink-0" style={{ color: '#003F7F' }}></i>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>Right to Restrict Processing</p>
                        <p className="text-xs mb-2" style={{ color: '#666666' }}>Limit how we use your data</p>
                        <button 
                          onClick={() => setActiveSection('privacy')}
                          className="text-xs font-semibold cursor-pointer whitespace-nowrap" 
                          style={{ color: '#003F7F' }}
                        >
                          Privacy Settings →
                        </button>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <i className="ri-download-2-line text-lg flex-shrink-0" style={{ color: '#003F7F' }}></i>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>Right to Data Portability</p>
                        <p className="text-xs mb-2" style={{ color: '#666666' }}>Receive your data in a machine-readable format</p>
                        <button 
                          onClick={() => setShowExportData(true)}
                          className="text-xs font-semibold cursor-pointer whitespace-nowrap" 
                          style={{ color: '#003F7F' }}
                        >
                          Export Data →
                        </button>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <i className="ri-close-circle-line text-lg flex-shrink-0" style={{ color: '#003F7F' }}></i>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>Right to Object</p>
                        <p className="text-xs mb-2" style={{ color: '#666666' }}>Object to processing for specific purposes</p>
                        <button 
                          onClick={() => {
                            setPersonalizedContent(false);
                            setAnalyticsSharing(false);
                            showToast('Personalization and analytics disabled');
                          }}
                          className="text-xs font-semibold cursor-pointer whitespace-nowrap" 
                          style={{ color: '#003F7F' }}
                        >
                          Opt Out →
                        </button>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <i className="ri-alert-line text-lg flex-shrink-0" style={{ color: '#003F7F' }}></i>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>Right to Lodge a Complaint</p>
                        <p className="text-xs mb-2" style={{ color: '#666666' }}>File a complaint with the Office of the Data Protection Commissioner (ODPC)</p>
                        <a 
                          href="https://www.odpc.go.ke" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-xs font-semibold cursor-pointer whitespace-nowrap" 
                          style={{ color: '#003F7F' }}
                        >
                          Visit ODPC Website →
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Compliance */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
              <h3 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Regulatory Compliance</h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <i className="ri-checkbox-circle-fill" style={{ color: '#22C55E', fontSize: '16px' }}></i>
                  <div>
                    <p className="text-xs font-semibold" style={{ color: '#1F2937' }}>Kenya Data Protection Act, 2019</p>
                    <p className="text-xs" style={{ color: '#666666' }}>Registered with ODPC</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <i className="ri-checkbox-circle-fill" style={{ color: '#22C55E', fontSize: '16px' }}></i>
                  <div>
                    <p className="text-xs font-semibold" style={{ color: '#1F2937' }}>Kenya Digital Health Act, Act No. 15 of 2023</p>
                    <p className="text-xs" style={{ color: '#666666' }}>Consumer health data protections for MyTracker</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="text-sm font-bold mb-2" style={{ color: '#003F7F' }}>Questions About Your Data?</h3>
              <p className="text-xs mb-3" style={{ color: '#666666' }}>
                Contact our Data Protection Officer for any privacy concerns or to exercise your rights.
              </p>
              <a 
                href="mailto:privacy@carekin.com"
                className="text-xs font-semibold cursor-pointer whitespace-nowrap" 
                style={{ color: '#003F7F' }}
              >
                privacy@carekin.com
              </a>
            </div>
          </div>
        )}

        {/* HELP & SUPPORT */}
        {activeSection === 'help' && (
          <div className="px-4 space-y-6">
            {/* Getting Started */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Getting Started</h2>
              <div className="space-y-2">
                {[
                  { id: 'faq1', q: 'What is CareKin?', a: 'CareKin is a patient-centered social platform designed for people living with chronic illnesses and health challenges. Connect with others (Kins), track your health journey with MyTracker, join support groups, and access healthcare provider resources—all in a safe, private environment.' },
                  { id: 'faq2', q: 'How do I create an account?', a: 'Tap "Sign Up" on the login screen, enter your email, create a password, and provide your first name. You must be 18+ to use CareKin. Verify your email to activate your account.' },
                  { id: 'faq3', q: 'Is CareKin free to use?', a: 'Yes! CareKin is completely free for all members. We show sponsored content from healthcare providers to support the platform, but all core features (posts, groups, messages, MyTracker) are free forever.' },
                  { id: 'faq4', q: 'Why only first names?', a: 'For your privacy and safety, CareKin displays only first names to other members. This protects your identity while allowing meaningful connections with the patient community.' }
                ].map((faq) => (
                  <div key={faq.id}>
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform text-left"
                      style={{ backgroundColor: '#F9FAFB' }}
                    >
                      <span className="text-sm font-medium pr-2" style={{ color: '#1F2937' }}>{faq.q}</span>
                      <i className={`ri-arrow-${expandedFAQs.has(faq.id) ? 'up' : 'down'}-s-line text-xl flex-shrink-0`} style={{ color: '#9CA3AF' }}></i>
                    </button>
                    {expandedFAQs.has(faq.id) && (
                      <div className="px-3 py-2">
                        <p className="text-xs" style={{ color: '#666666' }}>{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Features</h2>
              <div className="space-y-2">
                {[
                  { id: 'faq5', q: 'How do I create a post?', a: 'Tap the "+" button on the Home screen. Write your post, add photos if you want, choose your privacy setting (Public, Kins Only, or Private), and tap "Post". You can also add mood tags to share how you\'re feeling.' },
                  { id: 'faq6', q: 'What is MyTracker?', a: 'MyTracker is your personal health journal. Track daily moods, log symptoms, write journal entries, and view insights over time. All MyTracker data is private by default—you control who sees it. When creating appointments with healthcare providers, you can choose to share specific MyTracker entries.' },
                  { id: 'faq7', q: 'How do I send messages?', a: 'Go to the Messages screen, tap the "+" button, and select a Kin or create a group chat. All messages are end-to-end encrypted for your privacy. You can also message members of your support groups.' },
                  { id: 'faq8', q: 'What are Support Groups?', a: 'Support Groups are communities for people with specific health conditions (e.g., "Diabetes Kenya", "Cancer Warriors"). Join groups to connect with others facing similar challenges, share experiences, and access resources. Find groups in the Community screen.' },
                  { id: 'faq9', q: 'What are Group Chats?', a: 'Group Chats are private conversations between you and 2+ Kins (friends). Use them to coordinate plans, share updates with multiple Kins at once, or create small support circles. Unlike Support Groups, Group Chats are small and private.' },
                  { id: 'faq10', q: 'How do I connect with Kins?', a: 'Kins are your connections on CareKin (like friends). Send a Kin request by visiting someone\'s profile and tapping "Add Kin". Once accepted, you can message them, see their posts (if they share with Kins), and support each other.' },
                  { id: 'faq11', q: 'Can I share MyTracker data with my doctor?', a: 'Yes! When you create an appointment, you\'ll be prompted to choose whether to share specific MyTracker data with your healthcare provider. You select exactly which moods, symptoms, or journal entries to share—or skip sharing entirely. We NEVER share automatically.' }
                ].map((faq) => (
                  <div key={faq.id}>
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform text-left"
                      style={{ backgroundColor: '#F9FAFB' }}
                    >
                      <span className="text-sm font-medium pr-2" style={{ color: '#1F2937' }}>{faq.q}</span>
                      <i className={`ri-arrow-${expandedFAQs.has(faq.id) ? 'up' : 'down'}-s-line text-xl flex-shrink-0`} style={{ color: '#9CA3AF' }}></i>
                    </button>
                    {expandedFAQs.has(faq.id) && (
                      <div className="px-3 py-2">
                        <p className="text-xs" style={{ color: '#666666' }}>{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Privacy & Safety */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Privacy & Safety</h2>
              <div className="space-y-2">
                {[
                  { id: 'faq12', q: 'Is my data safe?', a: 'Yes. CareKin uses end-to-end encryption for messages, encrypted storage for all data, and secure transmission (TLS/SSL). We\'re compliant with Kenya Data Protection Act and Kenya Digital Health Act. Your MyTracker health data receives enhanced privacy protections.' },
                  { id: 'faq13', q: 'Who can see my posts?', a: 'You control post visibility. Choose "Public" (all CareKin members), "Kins Only" (only your connections), or "Private" (only you). You can change the default in Privacy & Security settings.' },
                  { id: 'faq14', q: 'Who can see my MyTracker data?', a: 'By default, only you. MyTracker is completely private unless you explicitly choose to share specific entries with specific people or healthcare providers. You have full control.' },
                  { id: 'faq15', q: 'Can I block someone?', a: 'Yes. Visit their profile, tap the menu (⋮), and select "Block". Blocked members can\'t see your posts, messages, groups, or MyTracker shares. Manage blocked members in Privacy & Security settings.' },
                  { id: 'faq16', q: 'How do I report inappropriate content?', a: 'Tap the menu (⋮) on any post, comment, or message and select "Report". Our moderation team reviews all reports within 24 hours. You can also report members from their profiles.' },
                  { id: 'faq17', q: 'Does CareKin sell my data?', a: 'No. We NEVER sell your personal data. Healthcare providers can show sponsored content based on aggregated, anonymized targeting (e.g., "members interested in diabetes support"), but they never see your individual data, MyTracker information, or identity.' }
                ].map((faq) => (
                  <div key={faq.id}>
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform text-left"
                      style={{ backgroundColor: '#F9FAFB' }}
                    >
                      <span className="text-sm font-medium pr-2" style={{ color: '#1F2937' }}>{faq.q}</span>
                      <i className={`ri-arrow-${expandedFAQs.has(faq.id) ? 'up' : 'down'}-s-line text-xl flex-shrink-0`} style={{ color: '#9CA3AF' }}></i>
                    </button>
                    {expandedFAQs.has(faq.id) && (
                      <div className="px-3 py-2">
                        <p className="text-xs" style={{ color: '#666666' }}>{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Troubleshooting */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Troubleshooting</h2>
              <div className="space-y-2">
                {[
                  { id: 'faq18', q: 'I forgot my password', a: 'On the login screen, tap "Forgot Password?". Enter your email and we\'ll send a password reset link. Check your spam folder if you don\'t see it within 5 minutes.' },
                  { id: 'faq19', q: 'I\'m not receiving notifications', a: 'Check: 1) Notification settings in CareKin (Settings > Notifications), 2) Phone notification permissions for CareKin, 3) Do Not Disturb mode isn\'t active. If issues persist, try logging out and back in.' },
                  { id: 'faq20', q: 'My posts aren\'t showing up', a: 'Check your post privacy settings. If set to "Private", only you can see them. If "Kins Only", only your connections see them. Also check your internet connection.' },
                  { id: 'faq21', q: 'How do I delete my account?', a: 'Go to Settings > Account Settings > Delete Account. This permanently removes all your data (profile, posts, messages, MyTracker) within 90 days. This action cannot be undone.' },
                  { id: 'faq22', q: 'The app is slow or crashing', a: 'Try: 1) Close and reopen the app, 2) Check for app updates, 3) Clear app cache (phone settings), 4) Restart your phone. If problems continue, contact support.' }
                ].map((faq) => (
                  <div key={faq.id}>
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform text-left"
                      style={{ backgroundColor: '#F9FAFB' }}
                    >
                      <span className="text-sm font-medium pr-2" style={{ color: '#1F2937' }}>{faq.q}</span>
                      <i className={`ri-arrow-${expandedFAQs.has(faq.id) ? 'up' : 'down'}-s-line text-xl flex-shrink-0`} style={{ color: '#9CA3AF' }}></i>
                    </button>
                    {expandedFAQs.has(faq.id) && (
                      <div className="px-3 py-2">
                        <p className="text-xs" style={{ color: '#666666' }}>{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Community Guidelines */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Community Guidelines</h2>
              <div className="bg-green-50 rounded-xl p-4 mb-3">
                <h3 className="text-sm font-semibold mb-2" style={{ color: '#059669' }}>Do's ✓</h3>
                <ul className="space-y-1">
                  <li className="text-xs flex items-start gap-2" style={{ color: '#059669' }}>
                    <span className="mt-0.5">✓</span>
                    <span>Be kind, supportive, and empathetic</span>
                  </li>
                  <li className="text-xs flex items-start gap-2" style={{ color: '#059669' }}>
                    <span className="mt-0.5">✓</span>
                    <span>Share your experiences and insights</span>
                  </li>
                  <li className="text-xs flex items-start gap-2" style={{ color: '#059669' }}>
                    <span className="mt-0.5">✓</span>
                    <span>Respect others' privacy and boundaries</span>
                  </li>
                  <li className="text-xs flex items-start gap-2" style={{ color: '#059669' }}>
                    <span className="mt-0.5">✓</span>
                    <span>Report inappropriate content</span>
                  </li>
                  <li className="text-xs flex items-start gap-2" style={{ color: '#059669' }}>
                    <span className="mt-0.5">✓</span>
                    <span>Celebrate others' milestones and progress</span>
                  </li>
                </ul>
              </div>
              <div className="bg-red-50 rounded-xl p-4">
                <h3 className="text-sm font-semibold mb-2" style={{ color: '#EF4444' }}>Don'ts ✗</h3>
                <ul className="space-y-1">
                  <li className="text-xs flex items-start gap-2" style={{ color: '#EF4444' }}>
                    <span className="mt-0.5">✗</span>
                    <span>Bully, harass, or discriminate</span>
                  </li>
                  <li className="text-xs flex items-start gap-2" style={{ color: '#EF4444' }}>
                    <span className="mt-0.5">✗</span>
                    <span>Share others' personal information</span>
                  </li>
                  <li className="text-xs flex items-start gap-2" style={{ color: '#EF4444' }}>
                    <span className="mt-0.5">✗</span>
                    <span>Give medical advice (share experiences only)</span>
                  </li>
                  <li className="text-xs flex items-start gap-2" style={{ color: '#EF4444' }}>
                    <span className="mt-0.5">✗</span>
                    <span>Spam or promote products/services</span>
                  </li>
                  <li className="text-xs flex items-start gap-2" style={{ color: '#EF4444' }}>
                    <span className="mt-0.5">✗</span>
                    <span>Post graphic medical images without warnings</span>
                  </li>
                  <li className="text-xs flex items-start gap-2" style={{ color: '#EF4444' }}>
                    <span className="mt-0.5">✗</span>
                    <span>Impersonate healthcare professionals</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Emergency Resources */}
            <div>
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>Emergency Resources (Kenya)</h2>
              <div className="bg-red-50 rounded-xl p-4 mb-3">
                <p className="text-xs font-semibold mb-2" style={{ color: '#EF4444' }}>
                  ⚠️ If you're experiencing a medical emergency, call emergency services immediately. CareKin is not a substitute for professional medical care.
                </p>
              </div>
              <div className="space-y-3">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm font-semibold mb-1" style={{ color: '#1F2937' }}>Emergency Services</p>
                  <a href="tel:999" className="text-sm font-bold cursor-pointer" style={{ color: '#EF4444' }}>999 or 112</a>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm font-semibold mb-1" style={{ color: '#1F2937' }}>Mental Health Crisis</p>
                  <p className="text-xs mb-1" style={{ color: '#666666' }}>Kenya Red Cross Counseling Hotline</p>
                  <a href="tel:1199" className="text-sm font-bold cursor-pointer" style={{ color: '#003F7F' }}>1199 (Toll-free)</a>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm font-semibold mb-1" style={{ color: '#1F2937' }}>Suicide Prevention</p>
                  <p className="text-xs mb-1" style={{ color: '#666666' }}>Befrienders Kenya</p>
                  <a href="tel:+254722178177" className="text-sm font-bold cursor-pointer" style={{ color: '#003F7F' }}>+254 722 178 177</a>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm font-semibold mb-1" style={{ color: '#1F2937' }}>Gender-Based Violence</p>
                  <p className="text-xs mb-1" style={{ color: '#666666' }}>Gender Violence Recovery Centre</p>
                  <a href="tel:1195" className="text-sm font-bold cursor-pointer" style={{ color: '#003F7F' }}>1195 (24/7 Hotline)</a>
                </div>
              </div>
            </div>

            {/* Contact Support */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Contact Support</h2>
              <div className="space-y-3">
                <a 
                  href="mailto:support@carekin.com"
                  className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform"
                  style={{ backgroundColor: '#F9FAFB' }}
                >
                  <div className="flex items-center gap-3">
                    <i className="ri-mail-line" style={{ color: '#003F7F', fontSize: '18px' }}></i>
                    <div className="text-left">
                      <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Email Support</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>support@carekin.com</p>
                    </div>
                  </div>
                  <i className="ri-arrow-right-s-line" style={{ color: '#9CA3AF' }}></i>
                </a>
                <button 
                  onClick={() => navigate('/help-center')}
                  className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform"
                  style={{ backgroundColor: '#F9FAFB' }}
                >
                  <div className="flex items-center gap-3">
                    <i className="ri-book-open-line" style={{ color: '#003F7F', fontSize: '18px' }}></i>
                    <div className="text-left">
                      <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Help Center</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Detailed guides and tutorials</p>
                    </div>
                  </div>
                  <i className="ri-arrow-right-s-line" style={{ color: '#9CA3AF' }}></i>
                </button>
                <button 
                  onClick={() => setShowFeedback(true)}
                  className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform"
                  style={{ backgroundColor: '#F9FAFB' }}
                >
                  <div className="flex items-center gap-3">
                    <i className="ri-feedback-line" style={{ color: '#003F7F', fontSize: '18px' }}></i>
                    <div className="text-left">
                      <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Send Feedback</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Help us improve CareKin</p>
                    </div>
                  </div>
                  <i className="ri-arrow-right-s-line" style={{ color: '#9CA3AF' }}></i>
                </button>
              </div>
              <p className="text-xs text-center mt-4" style={{ color: '#9CA3AF' }}>
                We typically respond within 24 hours
              </p>
            </div>
          </div>
        )}

        {/* ABOUT CAREKIN */}
        {activeSection === 'about' && (
          <div className="px-4 space-y-6">
            {/* Mission */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
              <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>Our Mission</h2>
              <p className="text-sm" style={{ color: '#666666' }}>
                CareKin empowers people living with chronic illnesses and health challenges to connect, support each other, and take control of their health journey—all in a safe, private, patient-centered environment.
              </p>
            </div>

            {/* What We Do */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>What We Do</h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#E6F2FF' }}>
                    <i className="ri-group-line" style={{ color: '#003F7F', fontSize: '20px' }}></i>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-1" style={{ color: '#1F2937' }}>Connect Patients</p>
                    <p className="text-xs" style={{ color: '#666666' }}>
                      Build meaningful connections with others facing similar health challenges. Share experiences, offer support, and never feel alone.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#E6F2FF' }}>
                    <i className="ri-heart-pulse-line" style={{ color: '#003F7F', fontSize: '20px' }}></i>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-1" style={{ color: '#1F2937' }}>Track Health</p>
                    <p className="text-xs" style={{ color: '#666666' }}>
                      MyTracker helps you monitor moods, symptoms, and journal entries. Gain insights into patterns and share with healthcare providers when you choose.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#E6F2FF' }}>
                    <i className="ri-shield-user-line" style={{ color: '#003F7F', fontSize: '20px' }}></i>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-1" style={{ color: '#1F2937' }}>Protect Privacy</p>
                    <p className="text-xs" style={{ color: '#666666' }}>
                      First names only, end-to-end encryption, screenshot protection, and full control over your data. Your health information is yours.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#E6F2FF' }}>
                    <i className="ri-hospital-line" style={{ color: '#003F7F', fontSize: '20px' }}></i>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-1" style={{ color: '#1F2937' }}>Bridge Healthcare</p>
                    <p className="text-xs" style={{ color: '#666666' }}>
                      Connect patients with verified healthcare providers through relevant, helpful content—never intrusive, always respectful.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Key Features</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: 'ri-chat-3-line', label: 'Social Feed', desc: 'Share & connect' },
                  { icon: 'ri-heart-pulse-line', label: 'MyTracker', desc: 'Health journaling' },
                  { icon: 'ri-group-line', label: 'Support Groups', desc: 'Community support' },
                  { icon: 'ri-message-3-line', label: 'Private Messages', desc: 'Encrypted chats' },
                  { icon: 'ri-user-add-line', label: 'Kin Connections', desc: 'Build your network' },
                  { icon: 'ri-calendar-line', label: 'Appointments', desc: 'Healthcare booking' }
                ].map((feature, idx) => (
                  <div key={idx} className="bg-gray-50 rounded-xl p-3">
                    <i className={feature.icon} style={{ color: '#003F7F', fontSize: '24px' }}></i>
                    <p className="text-sm font-semibold mt-2" style={{ color: '#1F2937' }}>{feature.label}</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Privacy Protection */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Privacy Protection</h2>
              <div className="bg-green-50 rounded-xl p-4">
                <div className="space-y-2">
                  {[
                    'First names only display',
                    'End-to-end encrypted messages',
                    'Screenshot protection',
                    'No phone number collection',
                    'Patient-controlled MyTracker sharing',
                    'Kenya Data Protection Act compliant',
                    'Kenya Digital Health Act compliant'
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <i className="ri-shield-check-fill" style={{ color: '#22C55E', fontSize: '16px' }}></i>
                      <span className="text-xs" style={{ color: '#059669' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Healthcare Provider Content */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Healthcare Provider Content</h2>
              <p className="text-xs mb-3" style={{ color: '#666666' }}>
                CareKin is free because verified healthcare providers sponsor relevant content. This helps you discover health resources while keeping the platform accessible to all.
              </p>
              <div className="bg-blue-50 rounded-xl p-4">
                <h3 className="text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>How It Works</h3>
                <ul className="space-y-1">
                  <li className="text-xs flex items-start gap-2" style={{ color: '#003F7F' }}>
                    <span className="mt-0.5">•</span>
                    <span>Providers show content based on aggregated health interests (inferred from groups, MyTracker patterns, content interactions)</span>
                  </li>
                  <li className="text-xs flex items-start gap-2" style={{ color: '#003F7F' }}>
                    <span className="mt-0.5">•</span>
                    <span>They NEVER see your personal data or MyTracker information</span>
                  </li>
                  <li className="text-xs flex items-start gap-2" style={{ color: '#003F7F' }}>
                    <span className="mt-0.5">•</span>
                    <span>All sponsored content is clearly labeled</span>
                  </li>
                  <li className="text-xs flex items-start gap-2" style={{ color: '#003F7F' }}>
                    <span className="mt-0.5">•</span>
                    <span>You can opt out of personalized content anytime</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Legal */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Legal & Compliance</h2>
              <div className="space-y-2">
                <a 
                  href="#"
                  onClick={(e) => { e.preventDefault(); navigate('/terms'); }}
                  className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform"
                  style={{ backgroundColor: '#F9FAFB' }}
                >
                  <span className="text-sm" style={{ color: '#1F2937' }}>Terms of Service</span>
                  <i className="ri-arrow-right-s-line" style={{ color: '#9CA3AF' }}></i>
                </a>
                <a 
                  href="#"
                  onClick={(e) => { e.preventDefault(); navigate('/privacy'); }}
                  className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform"
                  style={{ backgroundColor: '#F9FAFB' }}
                >
                  <span className="text-sm" style={{ color: '#1F2937' }}>Privacy Policy</span>
                  <i className="ri-arrow-right-s-line" style={{ color: '#9CA3AF' }}></i>
                </a>
                <a 
                  href="#"
                  onClick={(e) => { e.preventDefault(); navigate('/health-privacy'); }}
                  className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform"
                  style={{ backgroundColor: '#F9FAFB' }}
                >
                  <span className="text-sm" style={{ color: '#1F2937' }}>Consumer Health Data Privacy Policy</span>
                  <i className="ri-arrow-right-s-line" style={{ color: '#9CA3AF' }}></i>
                </a>
                <a 
                  href="#"
                  onClick={(e) => { e.preventDefault(); navigate('/community-guidelines'); }}
                  className="w-full flex items-center justify-between p-3 rounded-lg cursor-pointer active:scale-98 transition-transform"
                  style={{ backgroundColor: '#F9FAFB' }}
                >
                  <span className="text-sm" style={{ color: '#1F2937' }}>Community Guidelines</span>
                  <i className="ri-arrow-right-s-line" style={{ color: '#9CA3AF' }}></i>
                </a>
              </div>
            </div>

            {/* Regulatory Compliance */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
              <h3 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Regulatory Compliance</h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <i className="ri-checkbox-circle-fill" style={{ color: '#22C55E', fontSize: '16px' }}></i>
                  <div>
                    <p className="text-xs font-semibold" style={{ color: '#1F2937' }}>Kenya Data Protection Act, 2019</p>
                    <p className="text-xs" style={{ color: '#666666' }}>Registered with ODPC</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <i className="ri-checkbox-circle-fill" style={{ color: '#22C55E', fontSize: '16px' }}></i>
                  <div>
                    <p className="text-xs font-semibold" style={{ color: '#1F2937' }}>Kenya Digital Health Act, Act No. 15 of 2023</p>
                    <p className="text-xs" style={{ color: '#666666' }}>Consumer health data protections for MyTracker</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Contact Us</h2>
              <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                <div>
                  <p className="text-xs font-semibold mb-1" style={{ color: '#666666' }}>Company</p>
                  <p className="text-sm" style={{ color: '#1F2937' }}>UNIiDIFF LLC</p>
                </div>
                <div>
                  <p className="text-xs font-semibold mb-1" style={{ color: '#666666' }}>Email</p>
                  <a href="mailto:hello@carekin.com" className="text-sm cursor-pointer" style={{ color: '#003F7F' }}>hello@carekin.com</a>
                </div>
                <div>
                  <p className="text-xs font-semibold mb-1" style={{ color: '#666666' }}>Support</p>
                  <a href="mailto:support@carekin.com" className="text-sm cursor-pointer" style={{ color: '#003F7F' }}>support@carekin.com</a>
                </div>
                <div>
                  <p className="text-xs font-semibold mb-1" style={{ color: '#666666' }}>Privacy</p>
                  <a href="mailto:privacy@carekin.com" className="text-sm cursor-pointer" style={{ color: '#003F7F' }}>privacy@carekin.com</a>
                </div>
              </div>
            </div>

            {/* Version Info */}
            <div className="text-center">
              <p className="text-xs" style={{ color: '#9CA3AF' }}>CareKin v1.0.0 (Build 100)</p>
              <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>Last updated: January 15, 2025</p>
              <p className="text-xs mt-2" style={{ color: '#9CA3AF' }}>
                Made with <span style={{ color: '#FF1493' }}>❤</span> for the patient community
              </p>
              <p className="text-xs mt-2" style={{ color: '#9CA3AF' }}>© 2025 UNIiDIFF LLC. All rights reserved.</p>
            </div>
          </div>
        )}

      </div>

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-fade-in">
          <div className="bg-green-600 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2">
            <i className="ri-checkbox-circle-fill text-xl"></i>
            <span className="text-sm font-medium">{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showChangePassword && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowChangePassword(false)}></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl w-[90%] max-w-sm p-6 z-50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold" style={{ color: '#003F7F' }}>Change Password</h3>
              <button onClick={() => setShowChangePassword(false)} className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform">
                <i className="ri-close-line text-2xl text-gray-600"></i>
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold mb-1.5 block" style={{ color: '#666666' }}>Current Password</label>
                <input type="password" placeholder="Enter current password" className="w-full px-4 py-3 rounded-lg text-sm" style={{ backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', color: '#1F2937' }} />
              </div>
              <div>
                <label className="text-xs font-semibold mb-1.5 block" style={{ color: '#666666' }}>New Password</label>
                <input type="password" placeholder="Enter new password" className="w-full px-4 py-3 rounded-lg text-sm" style={{ backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', color: '#1F2937' }} />
                <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>At least 8 characters, 1 uppercase, 1 number</p>
              </div>
              <div>
                <label className="text-xs font-semibold mb-1.5 block" style={{ color: '#666666' }}>Confirm New Password</label>
                <input type="password" placeholder="Confirm new password" className="w-full px-4 py-3 rounded-lg text-sm" style={{ backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', color: '#1F2937' }} />
              </div>
              <button onClick={() => { setShowChangePassword(false); showToast('Password changed successfully'); }} className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ backgroundColor: '#003F7F' }}>
                Change Password
              </button>
            </div>
          </div>
        </>
      )}

      {/* 2FA Setup Modal */}
      {showSetup2FA && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowSetup2FA(false)}></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl w-[90%] max-w-sm p-6 z-50 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold" style={{ color: '#003F7F' }}>Two-Factor Authentication</h3>
              <button onClick={() => setShowSetup2FA(false)} className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform">
                <i className="ri-close-line text-2xl text-gray-600"></i>
              </button>
            </div>
            {!twoFactorAuth ? (
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="text-xs" style={{ color: '#003F7F' }}>
                    Add an extra layer of security to your account. You'll need to enter a code from your authenticator app when logging in.
                  </p>
                </div>
                <div className="bg-gray-100 rounded-xl p-4 flex items-center justify-center" style={{ minHeight: '200px' }}>
                  <div className="text-center">
                    <i className="ri-qr-code-line text-6xl mb-2" style={{ color: '#9CA3AF' }}></i>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>QR Code would appear here</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold mb-2" style={{ color: '#666666' }}>Manual Entry Key</p>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs font-mono text-center" style={{ color: '#1F2937' }}>ABCD EFGH IJKL MNOP</p>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold mb-1.5 block" style={{ color: '#666666' }}>Enter 6-digit code from app</label>
                  <input type="text" placeholder="000000" maxLength={6} className="w-full px-4 py-3 rounded-lg text-sm text-center font-mono" style={{ backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', color: '#1F2937' }} />
                </div>
                <button onClick={() => { setTwoFactorAuth(true); setShowSetup2FA(false); showToast('2FA enabled successfully'); }} className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ backgroundColor: '#003F7F' }}>
                  Enable 2FA
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-green-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <i className="ri-shield-check-fill text-xl" style={{ color: '#22C55E' }}></i>
                    <p className="text-sm font-semibold" style={{ color: '#059669' }}>2FA is Active</p>
                  </div>
                  <p className="text-xs" style={{ color: '#059669' }}>Your account is protected with two-factor authentication</p>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Backup Codes</p>
                  <p className="text-xs mb-3" style={{ color: '#666666' }}>Save these codes in a safe place. Use them if you lose access to your authenticator app.</p>
                  <div className="bg-gray-50 rounded-lg p-3 space-y-1">
                    {['1234-5678', '2345-6789', '3456-7890', '4567-8901', '5678-9012'].map((code, idx) => (
                      <p key={idx} className="text-xs font-mono" style={{ color: '#1F2937' }}>{code}</p>
                    ))}
                  </div>
                </div>
                <button onClick={() => showToast('Backup codes copied')} className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ border: '2px solid #003F7F', color: '#003F7F' }}>
                  Copy Backup Codes
                </button>
                <button onClick={() => { setTwoFactorAuth(false); setShowSetup2FA(false); showToast('2FA disabled'); }} className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ border: '2px solid #EF4444', color: '#EF4444' }}>
                  Disable 2FA
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* Active Sessions Modal */}
      {showActiveSessions && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowActiveSessions(false)}></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl w-[90%] max-w-sm p-6 z-50 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold" style={{ color: '#003F7F' }}>Active Sessions</h3>
              <button onClick={() => setShowActiveSessions(false)} className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform">
                <i className="ri-close-line text-2xl text-gray-600"></i>
              </button>
            </div>
            <div className="space-y-3">
              {[
                { device: 'iPhone 14 Pro', location: 'Nairobi, Kenya', time: 'Active now', current: true },
                { device: 'Chrome on Windows', location: 'Nairobi, Kenya', time: '2 hours ago', current: false },
                { device: 'Safari on iPad', location: 'Mombasa, Kenya', time: '1 day ago', current: false }
              ].map((session, idx) => (
                <div key={idx} className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <i className="ri-device-line" style={{ color: '#003F7F', fontSize: '18px' }}></i>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>{session.device}</p>
                        {session.current && <span className="text-xs px-2 py-0.5 rounded whitespace-nowrap" style={{ backgroundColor: '#D1FAE5', color: '#059669' }}>Current</span>}
                      </div>
                    </div>
                    {!session.current && (
                      <button onClick={() => showToast('Session logged out')} className="text-xs font-semibold cursor-pointer whitespace-nowrap" style={{ color: '#EF4444' }}>
                        Logout
                      </button>
                    )}
                  </div>
                  <p className="text-xs" style={{ color: '#666666' }}>
                    <i className="ri-map-pin-line mr-1"></i>{session.location}
                  </p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>
                    <i className="ri-time-line mr-1"></i>{session.time}
                  </p>
                </div>
              ))}
            </div>
            <button onClick={() => { setShowActiveSessions(false); setShowLogoutAll(true); }} className="w-full mt-4 py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ border: '2px solid #EF4444', color: '#EF4444' }}>
              Logout All Other Devices
            </button>
          </div>
        </>
      )}

      {/* Blocked Members Modal */}
      {showBlockedMembers && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowBlockedMembers(false)}></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl w-[90%] max-w-sm p-6 z-50 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold" style={{ color: '#003F7F' }}>Blocked Members</h3>
              <button onClick={() => setShowBlockedMembers(false)} className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform">
                <i className="ri-close-line text-2xl text-gray-600"></i>
              </button>
            </div>
            {blockedMembers.length === 0 ? (
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <i className="ri-user-forbid-line text-5xl mb-3" style={{ color: '#9CA3AF' }}></i>
                <p className="text-sm font-semibold mb-1" style={{ color: '#1F2937' }}>No Blocked Members</p>
                <p className="text-xs" style={{ color: '#666666' }}>
                  When you block someone, they won't be able to see your posts, messages, or MyTracker shares.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {blockedMembers.map((member) => (
                  <div key={member.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate" style={{ color: '#1F2937' }}>{member.name}</p>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>Blocked {member.blockedDate}</p>
                    </div>
                    <button
                      onClick={() => {
                        setBlockedMembers(blockedMembers.filter(m => m.id !== member.id));
                        showToast(`${member.name} unblocked`);
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap active:scale-95 transition-transform"
                      style={{ backgroundColor: '#FEE2E2', color: '#EF4444' }}
                    >
                      Unblock
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* Pause Notifications Modal */}
      {showPauseNotifications && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowPauseNotifications(false)}></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl w-[90%] max-w-sm p-6 z-50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold" style={{ color: '#003F7F' }}>Pause Notifications</h3>
              <button onClick={() => setShowPauseNotifications(false)} className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform">
                <i className="ri-close-line text-2xl text-gray-600"></i>
              </button>
            </div>
            <p className="text-sm mb-4" style={{ color: '#666666' }}>
              Temporarily pause all notifications except critical security alerts.
            </p>
            <div className="space-y-2 mb-6">
              {[
                { value: '1hour', label: '1 hour' },
                { value: '8hours', label: '8 hours' },
                { value: '24hours', label: '24 hours' },
                { value: '1week', label: '1 week' }
              ].map((option) => (
                <button key={option.value} onClick={() => setPauseDuration(option.value)} className="w-full p-3 rounded-lg cursor-pointer text-left flex items-center gap-3 active:scale-98 transition-transform" style={{ backgroundColor: pauseDuration === option.value ? '#E6F2FF' : '#F9FAFB', border: `2px solid ${pauseDuration === option.value ? '#003F7F' : 'transparent'}` }}>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${pauseDuration === option.value ? 'border-blue-900' : 'border-gray-300'}`}>
                    {pauseDuration === option.value && <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#003F7F' }}></div>}
                  </div>
                  <span className="text-sm font-medium" style={{ color: '#1F2937' }}>{option.label}</span>
                </button>
              ))}
            </div>
            <button onClick={() => { setShowPauseNotifications(false); showToast(`Notifications paused for ${pauseDuration === '1hour' ? '1 hour' : pauseDuration === '8hours' ? '8 hours' : pauseDuration === '24hours' ? '24 hours' : '1 week'}`); }} className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ backgroundColor: '#F59E0B' }}>
              Pause Notifications
            </button>
          </div>
        </>
      )}

      {/* Deactivate Account Modal */}
      {showDeactivateAccount && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowDeactivateAccount(false)}></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl w-[90%] max-w-sm p-6 z-50 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold" style={{ color: '#003F7F' }}>Deactivate Account</h3>
              <button onClick={() => setShowDeactivateAccount(false)} className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform">
                <i className="ri-close-line text-2xl text-gray-600"></i>
              </button>
            </div>
            <div className="bg-yellow-50 rounded-xl p-4 mb-4">
              <p className="text-xs" style={{ color: '#F59E0B' }}>
                <strong>Temporary Break:</strong> Your profile, posts, and messages will be hidden. You can reactivate anytime by logging back in.
              </p>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-2">
                <i className="ri-eye-off-line mt-0.5" style={{ color: '#666666', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>Your profile will be hidden from other members</p>
              </div>
              <div className="flex items-start gap-2">
                <i className="ri-message-off-line mt-0.5" style={{ color: '#666666', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>You won't receive notifications</p>
              </div>
              <div className="flex items-start gap-2">
                <i className="ri-save-line mt-0.5" style={{ color: '#666666', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>All your data will be preserved</p>
              </div>
              <div className="flex items-start gap-2">
                <i className="ri-restart-line mt-0.5" style={{ color: '#666666', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>Reactivate anytime by logging in</p>
              </div>
            </div>
            <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>How long?</p>
            <div className="space-y-2 mb-6">
              {[
                { value: '1week', label: '1 week' },
                { value: '1month', label: '1 month' },
                { value: '3months', label: '3 months' },
                { value: 'indefinite', label: 'Until I reactivate' }
              ].map((option) => (
                <button key={option.value} onClick={() => setDeactivateDuration(option.value)} className="w-full p-3 rounded-lg cursor-pointer text-left flex items-center gap-3 active:scale-98 transition-transform" style={{ backgroundColor: deactivateDuration === option.value ? '#FEF3C7' : '#F9FAFB', border: `2px solid ${deactivateDuration === option.value ? '#F59E0B' : 'transparent'}` }}>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${deactivateDuration === option.value ? 'border-yellow-600' : 'border-gray-300'}`}>
                    {deactivateDuration === option.value && <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#F59E0B' }}></div>}
                  </div>
                  <span className="text-sm font-medium" style={{ color: '#1F2937' }}>{option.label}</span>
                </button>
              ))}
            </div>
            <button onClick={() => { setShowDeactivateAccount(false); showToast('Account deactivated. Come back anytime!'); setTimeout(() => navigate('/login'), 2000); }} className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ backgroundColor: '#F59E0B' }}>
              Deactivate Account
            </button>
            <button onClick={() => setShowDeactivateAccount(false)} className="w-full mt-3 py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ border: '2px solid #E0E0E0', color: '#666666' }}>
              Cancel
            </button>
          </div>
        </>
      )}

      {/* Delete Account Modal */}
      {showDeleteAccount && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowDeleteAccount(false)}></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl w-[90%] max-w-sm p-6 z-50 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold" style={{ color: '#EF4444' }}>Delete Account</h3>
              <button onClick={() => setShowDeleteAccount(false)} className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform">
                <i className="ri-close-line text-2xl text-gray-600"></i>
              </button>
            </div>
            <div className="bg-red-50 rounded-xl p-4 mb-4">
              <div className="flex items-start gap-2">
                <i className="ri-error-warning-fill text-xl flex-shrink-0" style={{ color: '#EF4444' }}></i>
                <div>
                  <p className="text-sm font-semibold mb-1" style={{ color: '#EF4444' }}>This action is permanent</p>
                  <p className="text-xs" style={{ color: '#EF4444' }}>
                    All your data will be permanently deleted within 90 days. This cannot be undone.
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-2">
                <i className="ri-delete-bin-line mt-0.5" style={{ color: '#EF4444', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>Profile, posts, and comments deleted</p>
              </div>
              <div className="flex items-start gap-2">
                <i className="ri-message-off-line mt-0.5" style={{ color: '#EF4444', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>All messages permanently removed</p>
              </div>
              <div className="flex items-start gap-2">
                <i className="ri-heart-pulse-line mt-0.5" style={{ color: '#EF4444', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>MyTracker data (moods, journals, symptoms) deleted</p>
              </div>
              <div className="flex items-start gap-2">
                <i className="ri-group-line mt-0.5" style={{ color: '#EF4444', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>Removed from all groups and Kin connections</p>
              </div>
              <div className="flex items-start gap-2">
                <i className="ri-time-line mt-0.5" style={{ color: '#EF4444', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>90-day deletion timeline (Kenya Data Protection Act)</p>
              </div>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 mb-4">
              <p className="text-xs" style={{ color: '#003F7F' }}>
                <strong>Consider deactivating instead:</strong> Take a break without losing your data. You can reactivate anytime.
              </p>
            </div>
            <div className="mb-6">
              <label className="text-xs font-semibold mb-2 block" style={{ color: '#666666' }}>
                Type "delete my account" to confirm
              </label>
              <input type="text" value={deleteConfirmText} onChange={(e) => setDeleteConfirmText(e.target.value)} placeholder="delete my account" className="w-full px-4 py-3 rounded-lg text-sm" style={{ backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', color: '#1F2937' }} />
            </div>
            <button onClick={handleDeleteAccount} disabled={deleteConfirmText.toLowerCase() !== 'delete my account'} className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer whitespace-nowrap active:scale-98 transition-transform disabled:cursor-not-allowed" style={{ backgroundColor: deleteConfirmText.toLowerCase() === 'delete my account' ? '#EF4444' : '#CCCCCC' }}>
              Permanently Delete Account
            </button>
            <button onClick={() => setShowDeleteAccount(false)} className="w-full mt-3 py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ border: '2px solid #E0E0E0', color: '#666666' }}>
              Cancel
            </button>
          </div>
        </>
      )}

      {/* Delete Tracker Modal */}
      {showDeleteTracker && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowDeleteTracker(false)}></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl w-[90%] max-w-sm p-6 z-50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold" style={{ color: '#003F7F' }}>Delete MyTracker Data</h3>
              <button onClick={() => setShowDeleteTracker(false)} className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform">
                <i className="ri-close-line text-2xl text-gray-600"></i>
              </button>
            </div>
            <p className="text-sm mb-4" style={{ color: '#666666' }}>
              Choose what MyTracker data to delete. This action cannot be undone.
            </p>
            <div className="space-y-2 mb-6">
              <button onClick={() => { setShowDeleteTracker(false); showToast('Mood entries deleted'); }} className="w-full p-3 rounded-lg cursor-pointer text-left flex items-center justify-between active:scale-98 transition-transform" style={{ backgroundColor: '#F9FAFB' }}>
                <div className="flex items-center gap-3">
                  <i className="ri-emotion-line" style={{ color: '#003F7F', fontSize: '18px' }}></i>
                  <span className="text-sm font-medium" style={{ color: '#1F2937' }}>Delete all mood entries</span>
                </div>
                <i className="ri-arrow-right-s-line" style={{ color: '#9CA3AF' }}></i>
              </button>
              <button onClick={() => { setShowDeleteTracker(false); showToast('Journal entries deleted'); }} className="w-full p-3 rounded-lg cursor-pointer text-left flex items-center justify-between active:scale-98 transition-transform" style={{ backgroundColor: '#F9FAFB' }}>
                <div className="flex items-center gap-3">
                  <i className="ri-book-line" style={{ color: '#003F7F', fontSize: '18px' }}></i>
                  <span className="text-sm font-medium" style={{ color: '#1F2937' }}>Delete all journal entries</span>
                </div>
                <i className="ri-arrow-right-s-line" style={{ color: '#9CA3AF' }}></i>
              </button>
              <button onClick={() => { setShowDeleteTracker(false); showToast('Symptom logs deleted'); }} className="w-full p-3 rounded-lg cursor-pointer text-left flex items-center justify-between active:scale-98 transition-transform" style={{ backgroundColor: '#F9FAFB' }}>
                <div className="flex items-center gap-3">
                  <i className="ri-heart-pulse-line" style={{ color: '#003F7F', fontSize: '18px' }}></i>
                  <span className="text-sm font-medium" style={{ color: '#1F2937' }}>Delete all symptom logs</span>
                </div>
                <i className="ri-arrow-right-s-line" style={{ color: '#9CA3AF' }}></i>
              </button>
              <button onClick={() => { setShowDeleteTracker(false); showToast('All MyTracker data deleted'); }} className="w-full p-3 rounded-lg cursor-pointer text-left flex items-center justify-between active:scale-98 transition-transform" style={{ backgroundColor: '#FEE2E2' }}>
                <div className="flex items-center gap-3">
                  <i className="ri-delete-bin-line" style={{ color: '#EF4444', fontSize: '18px' }}></i>
                  <span className="text-sm font-medium" style={{ color: '#EF4444' }}>Delete ALL MyTracker data</span>
                </div>
                <i className="ri-arrow-right-s-line" style={{ color: '#EF4444' }}></i>
              </button>
            </div>
            <button onClick={() => setShowDeleteTracker(false)} className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ border: '2px solid #E0E0E0', color: '#666666' }}>
              Cancel
            </button>
          </div>
        </>
      )}

      {/* Export Data Modal */}
      {showExportData && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowExportData(false)}></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl w-[90%] max-w-sm p-6 z-50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold" style={{ color: '#003F7F' }}>Export Your Data</h3>
              <button onClick={() => setShowExportData(false)} className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform">
                <i className="ri-close-line text-2xl text-gray-600"></i>
              </button>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 mb-4">
              <p className="text-xs" style={{ color: '#003F7F' }}>
                We'll prepare a complete copy of your CareKin data including profile, posts, messages, groups, and MyTracker. You'll receive an email when it's ready (usually within 24 hours).
              </p>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-2">
                <i className="ri-user-line mt-0.5" style={{ color: '#003F7F', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>Profile information</p>
              </div>
              <div className="flex items-start gap-2">
                <i className="ri-chat-3-line mt-0.5" style={{ color: '#003F7F', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>Posts, comments, and reactions</p>
              </div>
              <div className="flex items-start gap-2">
                <i className="ri-message-3-line mt-0.5" style={{ color: '#003F7F', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>Messages and conversations</p>
              </div>
              <div className="flex items-start gap-2">
                <i className="ri-group-line mt-0.5" style={{ color: '#003F7F', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>Group memberships</p>
              </div>
              <div className="flex items-start gap-2">
                <i className="ri-heart-pulse-line mt-0.5" style={{ color: '#003F7F', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>MyTracker data (moods, journals, symptoms)</p>
              </div>
            </div>
            <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
              Format: JSON (machine-readable) + PDF (human-readable)
            </p>
            <button onClick={() => handleExportData('all')} className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ backgroundColor: '#003F7F' }}>
              Request Data Export
            </button>
            <button onClick={() => setShowExportData(false)} className="w-full mt-3 py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ border: '2px solid #E0E0E0', color: '#666666' }}>
              Cancel
            </button>
          </div>
        </>
      )}

      {/* Export Tracker Modal */}
      {showExportTracker && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowExportTracker(false)}></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl w-[90%] max-w-sm p-6 z-50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold" style={{ color: '#003F7F' }}>Export MyTracker Data</h3>
              <button onClick={() => setShowExportTracker(false)} className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform">
                <i className="ri-close-line text-2xl text-gray-600"></i>
              </button>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 mb-4">
              <p className="text-xs" style={{ color: '#003F7F' }}>
                Download your mood history, journal entries, and symptom logs. Perfect for sharing with healthcare providers or keeping personal records.
              </p>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-2">
                <i className="ri-emotion-line mt-0.5" style={{ color: '#003F7F', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>All mood check-ins with dates and intensity</p>
              </div>
              <div className="flex items-start gap-2">
                <i className="ri-book-line mt-0.5" style={{ color: '#003F7F', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>Journal entries with full text</p>
              </div>
              <div className="flex items-start gap-2">
                <i className="ri-heart-pulse-line mt-0.5" style={{ color: '#003F7F', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>Symptom logs with severity ratings</p>
              </div>
              <div className="flex items-start gap-2">
                <i className="ri-line-chart-line mt-0.5" style={{ color: '#003F7F', fontSize: '16px' }}></i>
                <p className="text-xs" style={{ color: '#666666' }}>Pattern insights and trends</p>
              </div>
            </div>
            <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>
              Format: PDF (easy to read and share with doctors)
            </p>
            <button onClick={() => handleExportData('tracker')} className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ backgroundColor: '#003F7F' }}>
              Export MyTracker
            </button>
            <button onClick={() => setShowExportTracker(false)} className="w-full mt-3 py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ border: '2px solid #E0E0E0', color: '#666666' }}>
              Cancel
            </button>
          </div>
        </>
      )}

      {/* Logout All Devices Modal */}
      {showLogoutAll && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowLogoutAll(false)}></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl w-[90%] max-w-sm p-6 z-50">
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FEF3C7' }}>
                <i className="ri-logout-box-line text-3xl" style={{ color: '#F59E0B' }}></i>
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#003F7F' }}>Logout All Devices?</h3>
              <p className="text-sm" style={{ color: '#666666' }}>
                This will log you out from all devices except this one. You'll need to log in again on other devices.
              </p>
            </div>
            <button onClick={() => { setShowLogoutAll(false); showToast('Logged out from all other devices'); }} className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ backgroundColor: '#F59E0B' }}>
              Logout All Other Devices
            </button>
            <button onClick={() => setShowLogoutAll(false)} className="w-full mt-3 py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-98 transition-transform" style={{ border: '2px solid #E0E0E0', color: '#666666' }}>
              Cancel
            </button>
          </div>
        </>
      )}

      {/* Feedback Modal */}
      {showFeedback && (
        <FeedbackModal
          isOpen={showFeedback}
          onClose={() => setShowFeedback(false)}
          onSubmit={(feedback) => {
            showToast('Feedback submitted successfully. Thank you!');
            setShowFeedback(false);
          }}
        />
      )}
    </div>
  );
}