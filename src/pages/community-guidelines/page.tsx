import { useNavigate } from 'react-router-dom';

export default function CommunityGuidelinesPage() {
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
            <h1 className="text-xl font-semibold text-gray-900">Community Guidelines</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <div className="prose prose-gray max-w-none">
            <p className="text-sm text-gray-500 mb-6">Last Updated: January 2025</p>

            <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 mb-8">
              <h3 className="text-lg font-semibold text-teal-900 mb-2">Our Mission</h3>
              <p className="text-teal-800 leading-relaxed">
                We're building a supportive community where expectant and new mothers can connect, share experiences, and support each other through their pregnancy and parenting journey. These guidelines help us maintain a safe, respectful, and welcoming environment for everyone.
              </p>
            </div>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Be Kind and Respectful</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Every member deserves to be treated with kindness and respect. We all have different experiences, backgrounds, and perspectives.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Treat others the way you want to be treated</li>
                <li>Be supportive and encouraging</li>
                <li>Respect different parenting choices and styles</li>
                <li>Avoid judgment and criticism</li>
                <li>Use inclusive language</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Keep It Safe</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Safety is our top priority. Help us maintain a safe environment by:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Not sharing personal information (addresses, phone numbers, etc.)</li>
                <li>Being cautious when meeting community members in person</li>
                <li>Reporting suspicious behavior or content</li>
                <li>Protecting your privacy and that of others</li>
                <li>Not sharing photos of children without parental consent</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Share Responsibly</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                When sharing content, please:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Share accurate information from reliable sources</li>
                <li>Clearly label opinions vs. facts</li>
                <li>Include content warnings for sensitive topics</li>
                <li>Respect copyright and give credit to original sources</li>
                <li>Avoid sharing graphic medical images without warnings</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Medical Information Guidelines</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                While we encourage sharing experiences, please remember:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>We are not medical professionals (unless verified)</li>
                <li>Always consult healthcare providers for medical advice</li>
                <li>Share personal experiences, not medical recommendations</li>
                <li>Include disclaimers when sharing health information</li>
                <li>Report dangerous medical misinformation</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Prohibited Content</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                The following content is strictly prohibited:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li><strong>Harassment or bullying:</strong> Including targeted attacks, threats, or intimidation</li>
                <li><strong>Hate speech:</strong> Content that attacks people based on race, ethnicity, religion, gender, sexual orientation, disability, or other protected characteristics</li>
                <li><strong>Spam:</strong> Excessive promotional content, repetitive posts, or unsolicited advertising</li>
                <li><strong>Misinformation:</strong> Deliberately false or misleading information, especially about health</li>
                <li><strong>Explicit content:</strong> Sexually explicit material or graphic violence</li>
                <li><strong>Illegal activities:</strong> Content promoting or facilitating illegal activities</li>
                <li><strong>Impersonation:</strong> Pretending to be someone else or creating fake accounts</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Marketplace Guidelines</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                When buying or selling in our marketplace:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Accurately describe items and their condition</li>
                <li>Use clear, honest photos</li>
                <li>Price items fairly</li>
                <li>Communicate promptly with buyers/sellers</li>
                <li>Complete transactions as agreed</li>
                <li>Only sell items that are legal and safe</li>
                <li>Don't sell recalled or dangerous products</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Group and Event Guidelines</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                When participating in groups or events:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Follow group-specific rules set by moderators</li>
                <li>Stay on topic for the group's purpose</li>
                <li>RSVP honestly to events</li>
                <li>Notify organizers if you can't attend</li>
                <li>Respect event guidelines and locations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Reporting and Moderation</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Help us maintain community standards:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Report content that violates these guidelines</li>
                <li>Use the report feature, don't engage with violators</li>
                <li>Provide context when reporting</li>
                <li>Trust our moderation team to handle reports</li>
                <li>Don't abuse the reporting system</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Consequences of Violations</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Violations of these guidelines may result in:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li><strong>Warning:</strong> First-time minor violations</li>
                <li><strong>Content removal:</strong> Violating posts or comments deleted</li>
                <li><strong>Temporary suspension:</strong> Limited access for repeated violations</li>
                <li><strong>Permanent ban:</strong> Severe or repeated violations</li>
                <li><strong>Legal action:</strong> For illegal activities or serious threats</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Privacy and Data</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Respect everyone's privacy:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Don't share others' personal information</li>
                <li>Don't screenshot and share private conversations</li>
                <li>Respect privacy settings and boundaries</li>
                <li>Don't use information shared in the community for other purposes</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Sensitive Topics</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                When discussing sensitive topics like pregnancy loss, mental health, or difficult experiences:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Use content warnings</li>
                <li>Be especially compassionate and supportive</li>
                <li>Avoid unsolicited advice</li>
                <li>Respect that everyone's experience is different</li>
                <li>Direct people to professional resources when appropriate</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Changes to Guidelines</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We may update these guidelines as our community grows and evolves. We'll notify you of significant changes. Continued use of the community indicates acceptance of updated guidelines.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Questions and Feedback</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                If you have questions about these guidelines or suggestions for improvement, please reach out through our feedback feature. We value your input in making this community better for everyone.
              </p>
            </section>

            <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 mt-8">
              <h3 className="text-lg font-semibold text-teal-900 mb-2">Thank You!</h3>
              <p className="text-teal-800 leading-relaxed">
                Thank you for being part of our community and helping us create a supportive, safe space for all members. Together, we can build something special! 💚
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
