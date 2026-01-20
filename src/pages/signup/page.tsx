import { useState } from 'react';
import { Link } from 'react-router-dom';
import CustomSelect from '../../components/base/CustomSelect';
import CustomDatePicker from '../../components/base/CustomDatePicker';
import CustomConfirm from '../../components/base/CustomConfirm';

export default function SignupPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    gender: '',
    dob: '',
    location: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showAgeWarning, setShowAgeWarning] = useState(false);

  // Password criteria state
  const [passwordCriteria, setPasswordCriteria] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Check password criteria
    if (name === 'password') {
      setPasswordCriteria({
        length: value.length >= 8,
        uppercase: /[A-Z]/.test(value),
        lowercase: /[a-z]/.test(value),
        number: /[0-9]/.test(value),
        special: /[!@#$%^&*(),.?":{}|<>]/.test(value)
      });
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateAge = (dob: string) => {
    const today = new Date();
    const birthDate = new Date(dob);
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      return age - 1;
    }
    return age;
  };

  const handleDateChange = (date: string) => {
    setFormData(prev => ({ ...prev, dob: date }));
    if (errors.dob) {
      setErrors(prev => ({ ...prev, dob: '' }));
    }
    
    // Check age immediately
    if (date) {
      const age = validateAge(date);
      if (age < 18) {
        setShowAgeWarning(true);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    // Validation
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.dob) newErrors.dob = 'Date of birth is required';
    else if (validateAge(formData.dob) < 18) newErrors.dob = 'You must be 18 or older to sign up';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Navigate to interests screen
    window.REACT_APP_NAVIGATE('/onboarding/interests');
  };

  const handleSocialSignup = (provider: 'google' | 'apple') => {
    // Social signup logic would go here
    console.log(`Signing up with ${provider}`);
    window.REACT_APP_NAVIGATE('/onboarding/interests');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <img 
            src="https://readdy.ai/api/search-image?query=modern%20healthcare%20logo%20design%20blue%20pink%20gradient%20heart%20pulse%20medical%20care%20community%20support%20minimalist&width=128&height=128&seq=carekin-logo&orientation=squarish"
            alt="CareKin"
            className="w-16 h-16 mx-auto mb-4 rounded-2xl shadow-lg"
          />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Join Our Community</h1>
          <p className="text-gray-600 text-sm">Create your account to get started</p>
        </div>

        {/* Social Signup Buttons */}
        <div className="space-y-3 mb-6">
          <button
            onClick={() => handleSocialSignup('google')}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white border-2 border-gray-200 rounded-xl hover:border-pink-300 hover:bg-pink-50 transition-all duration-200 shadow-sm"
          >
            <i className="ri-google-fill text-xl text-red-500"></i>
            <span className="font-medium text-gray-700 whitespace-nowrap">Continue with Google</span>
          </button>
          <button
            onClick={() => handleSocialSignup('apple')}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-black border-2 border-black rounded-xl hover:bg-gray-900 transition-all duration-200 shadow-sm"
          >
            <i className="ri-apple-fill text-xl text-white"></i>
            <span className="font-medium text-white whitespace-nowrap">Continue with Apple</span>
          </button>
        </div>

        {/* Divider */}
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-gradient-to-br from-pink-50 via-white to-pink-50 text-gray-500">Or sign up with email</span>
          </div>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Fields */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className={`w-full px-4 py-2.5 bg-white border ${errors.firstName ? 'border-red-400' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent text-sm`}
                placeholder="Jane"
              />
              {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className={`w-full px-4 py-2.5 bg-white border ${errors.lastName ? 'border-red-400' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent text-sm`}
                placeholder="Doe"
              />
              {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
            </div>
          </div>

          {/* Privacy Note */}
          <p className="text-xs text-gray-500 -mt-2">
            <i className="ri-information-line text-xs mr-1"></i>
            Only your first name will be displayed on the platform
          </p>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 bg-white border ${errors.email ? 'border-red-400' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent text-sm`}
              placeholder="jane@example.com"
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>

          {/* Gender and DOB */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
              <CustomSelect
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                error={errors.gender}
              >
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="rather-not-say">Rather not say</option>
              </CustomSelect>
            </div>
            <div>
              <CustomDatePicker
                label="Date of Birth"
                value={formData.dob}
                onChange={handleDateChange}
                showYearSelector={true}
              />
              {errors.dob && <p className="text-xs text-red-500 mt-1">{errors.dob}</p>}
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 bg-white border ${errors.location ? 'border-red-400' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent text-sm`}
              placeholder="e.g., Karen"
            />
            {errors.location && <p className="text-xs text-red-500 mt-1">{errors.location}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-2.5 bg-white border ${errors.password ? 'border-red-400' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent text-sm pr-10`}
                placeholder="At least 8 characters"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <i className={`${showPassword ? 'ri-eye-off-line' : 'ri-eye-line'} text-lg`}></i>
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
            
            {/* Password Criteria */}
            {formData.password && (
              <div className="mt-2 space-y-1">
                {!passwordCriteria.length && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <i className="ri-checkbox-blank-circle-line text-[10px]"></i>
                    <span>At least 8 characters</span>
                  </div>
                )}
                {!passwordCriteria.uppercase && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <i className="ri-checkbox-blank-circle-line text-[10px]"></i>
                    <span>One uppercase letter</span>
                  </div>
                )}
                {!passwordCriteria.lowercase && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <i className="ri-checkbox-blank-circle-line text-[10px]"></i>
                    <span>One lowercase letter</span>
                  </div>
                )}
                {!passwordCriteria.number && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <i className="ri-checkbox-blank-circle-line text-[10px]"></i>
                    <span>One number</span>
                  </div>
                )}
                {!passwordCriteria.special && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <i className="ri-checkbox-blank-circle-line text-[10px]"></i>
                    <span>One special character</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`w-full px-4 py-2.5 bg-white border ${errors.confirmPassword ? 'border-red-400' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent text-sm pr-10`}
                placeholder="Re-enter password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <i className={`${showConfirmPassword ? 'ri-eye-off-line' : 'ri-eye-line'} text-lg`}></i>
              </button>
            </div>
            {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>}
          </div>

          {/* Terms Checkbox */}
          <div>
            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className="mt-1 w-4 h-4 text-pink-500 border-gray-300 rounded focus:ring-pink-400 cursor-pointer"
              />
              <span className="text-xs text-gray-600">
                By signing up you agree to our{' '}
                <Link to="/terms" className="text-pink-500 hover:text-pink-600 font-medium">Terms of Use</Link>,{' '}
                <Link to="/community-guidelines" className="text-pink-500 hover:text-pink-600 font-medium">Community Guidelines</Link>, and{' '}
                <Link to="/privacy" className="text-pink-500 hover:text-pink-600 font-medium">Privacy Policies</Link>
              </span>
            </label>
            {errors.agreeToTerms && <p className="text-xs text-red-500 mt-1">{errors.agreeToTerms}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-400 to-pink-500 text-white py-3 rounded-xl font-semibold hover:from-pink-500 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-xl whitespace-nowrap"
          >
            Create Account
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-pink-500 hover:text-pink-600 font-semibold">
            Log in
          </Link>
        </p>
      </div>

      {/* Age Warning Modal */}
      {showAgeWarning && (
        <CustomConfirm
          isOpen={showAgeWarning}
          onClose={() => setShowAgeWarning(false)}
          onConfirm={() => setShowAgeWarning(false)}
          title="Age Requirement"
          message="This platform is for users aged 18 and above. Please ensure you meet the age requirement to continue."
          confirmText="I Understand"
          cancelText=""
          type="warning"
        />
      )}
    </div>
  );
}
