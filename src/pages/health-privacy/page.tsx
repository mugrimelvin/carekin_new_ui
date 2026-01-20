import { useNavigate } from 'react-router-dom';

export default function HealthPrivacyPage() {
  const navigate = useNavigate();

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
            <h1 className="text-xl font-semibold text-gray-900">Consumer Health Data Privacy Policy</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <div className="prose prose-gray max-w-none">
            <p className="text-sm text-gray-500 mb-6">Last Updated: January 2025</p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                This Consumer Health Data Privacy Policy describes how we collect, use, share, and protect your health-related information. We are committed to maintaining the highest standards of privacy and security for your sensitive health data.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. What is Consumer Health Data?</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Consumer health data includes any information that identifies or could reasonably be linked to you and relates to your health, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Pregnancy and due date information</li>
                <li>Mood tracking and mental health data</li>
                <li>Symptom logs and health tracking</li>
                <li>Journal entries related to health</li>
                <li>Appointment information with healthcare providers</li>
                <li>Biometric data (if collected)</li>
                <li>Health-related search queries</li>
                <li>Any other health or wellness information you provide</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. How We Collect Health Data</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We collect health data in the following ways:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li><strong>Direct input:</strong> Information you voluntarily provide through mood tracking, symptom logging, and journal entries</li>
                <li><strong>Account setup:</strong> Health information provided during registration (e.g., due date)</li>
                <li><strong>Feature usage:</strong> Data generated through your use of health tracking features</li>
                <li><strong>Healthcare provider interactions:</strong> Information related to appointments and consultations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. How We Use Your Health Data</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We use your health data only for the following purposes:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>To provide personalized health tracking and insights</li>
                <li>To generate health reports and visualizations</li>
                <li>To facilitate communication with healthcare providers (with your consent)</li>
                <li>To improve our health-related features and services</li>
                <li>To provide relevant health content and resources</li>
                <li>To ensure the security and integrity of our Service</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                <strong>We will never:</strong>
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Sell your health data to third parties</li>
                <li>Use your health data for advertising purposes</li>
                <li>Share your health data without your explicit consent</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Health Data Sharing</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We may share your health data only in the following limited circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li><strong>With your explicit consent:</strong> When you choose to share data with healthcare providers or other users</li>
                <li><strong>Service providers:</strong> With trusted service providers who help us operate our Service, under strict confidentiality agreements</li>
                <li><strong>Legal requirements:</strong> When required by law or to protect rights and safety</li>
                <li><strong>De-identified data:</strong> We may use aggregated, de-identified data for research and improvement purposes</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Health Data Security</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We implement enhanced security measures for health data, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>End-to-end encryption for sensitive health information</li>
                <li>Secure, encrypted storage systems</li>
                <li>Regular security audits and penetration testing</li>
                <li>Strict access controls and authentication</li>
                <li>Employee training on health data privacy</li>
                <li>Incident response procedures</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Your Rights Regarding Health Data</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                You have enhanced rights regarding your health data:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li><strong>Access:</strong> Request a copy of all your health data</li>
                <li><strong>Correction:</strong> Correct any inaccurate health information</li>
                <li><strong>Deletion:</strong> Request deletion of your health data at any time</li>
                <li><strong>Export:</strong> Download your health data in a portable format</li>
                <li><strong>Withdrawal:</strong> Withdraw consent for health data processing</li>
                <li><strong>Restriction:</strong> Limit how we use your health data</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Health Data Retention</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We retain your health data only as long as necessary to provide our services or as required by law. You can request deletion of your health data at any time. Upon deletion request:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>We will delete your health data within 30 days</li>
                <li>Backups will be deleted within 90 days</li>
                <li>De-identified data may be retained for research purposes</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Third-Party Health Services</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                If you choose to connect with third-party health services or healthcare providers through our platform, their own privacy policies will apply to data they collect. We encourage you to review their policies before sharing your information.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Geolocation and Health Data</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                If you enable location services, we may collect location data in connection with health features (e.g., finding nearby healthcare providers). This data is treated with the same level of protection as other health data.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Data Breach Notification</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                In the unlikely event of a data breach affecting your health data, we will:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Notify you within 72 hours of discovering the breach</li>
                <li>Provide details about what data was affected</li>
                <li>Explain steps we're taking to address the breach</li>
                <li>Offer guidance on protecting yourself</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">12. State-Specific Rights</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Depending on your location, you may have additional rights under state laws such as:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>California Consumer Privacy Act (CCPA)</li>
                <li>Washington My Health My Data Act</li>
                <li>Nevada Privacy Law</li>
                <li>Other applicable state health privacy laws</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Changes to This Policy</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We will notify you of any material changes to this Health Data Privacy Policy at least 30 days before they take effect. Continued use of health features after changes indicates acceptance of the updated policy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">14. Contact Us</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                If you have questions about how we handle your health data or wish to exercise your rights, please contact us through:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>The app's feedback feature</li>
                <li>Our support channels</li>
                <li>Our designated privacy officer</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
