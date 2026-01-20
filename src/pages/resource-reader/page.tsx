import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ResourceReaderPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { resource, openComments } = location.state || {};
  const [showComments, setShowComments] = useState(openComments || false);
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState('');
  const [likedComments, setLikedComments] = useState<{ [key: number]: boolean }>({});
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [showCopySuccess, setShowCopySuccess] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showSpeedOptions, setShowSpeedOptions] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [videoQuality, setVideoQuality] = useState('720p');
  const [showQualityOptions, setShowQualityOptions] = useState(false);

  // Get article-specific comments
  const getArticleComments = (resourceId: number) => {
    const commentsByResource: { [key: number]: any[] } = {
      1: [ // Breast Cancer Stages
        { id: 1, author: 'Sarah Mwangi', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20professional%20friendly&width=200&height=200&seq=rc1&orientation=squarish', text: 'This is incredibly helpful! I had no idea about the different stages. Thank you for sharing!', time: '2 days ago', likes: 24 },
        { id: 2, author: 'John Kamau', avatar: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20confident%20professional&width=200&height=200&seq=rc2&orientation=squarish', text: 'Very informative article. Could you also cover treatment options for each stage?', time: '3 days ago', likes: 18 },
        { id: 3, author: 'Grace Njeri', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20warm%20smile&width=200&height=200&seq=rc3&orientation=squarish', text: 'Excellent resource! Sharing this with my support group.', time: '5 days ago', likes: 15 },
      ],
      2: [ // Nutrition During Chemotherapy
        { id: 1, author: 'Mary Wanjiku', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20kind%20caring&width=200&height=200&seq=rc4&orientation=squarish', text: 'These nutrition tips really helped me during my treatment. Thank you!', time: '1 day ago', likes: 32 },
        { id: 2, author: 'David Omondi', avatar: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20friendly%20warm&width=200&height=200&seq=rc5&orientation=squarish', text: 'My wife is going through chemo now. This is very helpful information.', time: '4 days ago', likes: 21 },
      ],
      5: [ // Financial Planning
        { id: 1, author: 'Peter Maina', avatar: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20professional%20serious&width=200&height=200&seq=rc6&orientation=squarish', text: 'This article helped me understand my insurance options better. Very practical advice!', time: '1 week ago', likes: 45 },
        { id: 2, author: 'Lucy Akinyi', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20confident%20professional&width=200&height=200&seq=rc7&orientation=squarish', text: 'The section on government assistance programs was particularly helpful.', time: '1 week ago', likes: 28 },
      ],
      6: [ // Hair Care
        { id: 1, author: 'Faith Wambui', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20beautiful%20confident&width=200&height=200&seq=rc8&orientation=squarish', text: 'These tips made me feel more confident during treatment. Thank you!', time: '3 days ago', likes: 38 },
        { id: 2, author: 'Rose Chebet', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20elegant%20warm&width=200&height=200&seq=rc9&orientation=squarish', text: 'The scalp care advice is excellent. My scalp feels so much better now.', time: '5 days ago', likes: 19 },
      ],
      7: [ // SHA
        { id: 1, author: 'James Mutua', avatar: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20professional%20friendly&width=200&height=200&seq=rc10&orientation=squarish', text: 'Finally! A clear explanation of SHA. This helped me register successfully.', time: '2 days ago', likes: 56 },
        { id: 2, author: 'Anne Njoroge', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20professional%20warm&width=200&height=200&seq=rc11&orientation=squarish', text: 'The section on cancer coverage is very comprehensive. Thank you!', time: '4 days ago', likes: 42 },
      ],
      8: [ // PWD Tax Exemption
        { id: 1, author: 'Sarah Mwangi', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20professional%20friendly&width=200&height=200&seq=rc1&orientation=squarish', text: 'This is incredibly helpful! I had no idea about these exemptions. Thank you for sharing!', time: '2 days ago', likes: 24 },
        { id: 2, author: 'John Kamau', avatar: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20confident%20professional&width=200&height=200&seq=rc2&orientation=squarish', text: 'Very informative article. Could you also cover the VAT exemptions for PWDs?', time: '3 days ago', likes: 18 },
        { id: 3, author: 'Grace Njeri', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20warm%20smile&width=200&height=200&seq=rc3&orientation=squarish', text: 'Excellent resource! Sharing this with my support group.', time: '5 days ago', likes: 15 },
      ],
    };

    return commentsByResource[resourceId] || [];
  };

  // Initialize comments based on resource
  useState(() => {
    if (resource?.id) {
      setComments(getArticleComments(resource.id));
    }
  });

  const handleLikeComment = (commentId: number) => {
    setLikedComments(prev => ({ ...prev, [commentId]: !prev[commentId] }));
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const newCommentObj = {
        id: Date.now(),
        author: 'You',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=usermood&orientation=squarish',
        text: newComment,
        time: 'Just now',
        likes: 0
      };
      setComments([newCommentObj, ...comments]);
      setNewComment('');
    }
  };

  const handleShare = (method: string) => {
    if (method === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(resource.title + ' - https://carekin.app/resource/' + resource.id)}`, '_blank');
    } else if (method === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://carekin.app/resource/' + resource.id)}`, '_blank');
    } else if (method === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(resource.title)}&url=${encodeURIComponent('https://carekin.app/resource/' + resource.id)}`, '_blank');
    } else if (method === 'copy') {
      navigator.clipboard.writeText(`https://carekin.app/resource/${resource.id}`);
      setShowCopySuccess(true);
      setTimeout(() => setShowCopySuccess(false), 2000);
    }
    setShowShareOptions(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // HCP Author data
  const getAuthorData = (authorName: string) => {
    const authors: { [key: string]: any } = {
      'Dr. Sarah Kimani': {
        name: 'Dr. Sarah Kimani',
        specialty: 'Oncologist',
        hospital: 'Nairobi Hospital',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20doctor%20oncologist%20portrait%20smiling%20warm%20friendly%20medical%20coat&width=200&height=200&seq=hcp1&orientation=squarish',
        bio: 'Dr. Sarah Kimani is a board-certified oncologist with over 15 years of experience in cancer treatment and patient care. She specializes in breast cancer and has helped hundreds of patients navigate their cancer journey with compassion and expertise.',
        hasAppointments: true,
      },
      'Nutritionist Mary Wanjiku': {
        name: 'Mary Wanjiku',
        specialty: 'Clinical Nutritionist',
        hospital: 'Aga Khan Hospital',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20nutritionist%20portrait%20smiling%20warm%20friendly%20medical%20coat&width=200&height=200&seq=hcp2&orientation=squarish',
        bio: 'Mary Wanjiku is a certified clinical nutritionist specializing in oncology nutrition. She works closely with cancer patients to develop personalized nutrition plans that support treatment and recovery.',
        hasAppointments: true,
      },
      'Grace Muthoni': {
        name: 'Grace Muthoni',
        specialty: 'Mental Health Counselor',
        hospital: 'Karen Hospital',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20counselor%20portrait%20smiling%20warm%20friendly&width=200&height=200&seq=hcp3&orientation=squarish',
        bio: 'Grace Muthoni is a licensed mental health counselor with expertise in helping patients cope with chronic illness and cancer-related stress and anxiety.',
        hasAppointments: true,
      },
      'Physiotherapist John Omondi': {
        name: 'John Omondi',
        specialty: 'Physiotherapist',
        hospital: 'MP Shah Hospital',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20male%20physiotherapist%20portrait%20smiling%20warm%20friendly%20medical%20coat&width=200&height=200&seq=hcp4&orientation=squarish',
        bio: 'John Omondi is a certified physiotherapist specializing in post-surgical rehabilitation and cancer recovery exercises.',
        hasAppointments: false,
      },
      'Financial Advisor Peter Maina': {
        name: 'Peter Maina',
        specialty: 'Financial Advisor',
        hospital: 'Independent Consultant',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20male%20financial%20advisor%20portrait%20smiling%20warm%20friendly%20business%20suit&width=200&height=200&seq=hcp5&orientation=squarish',
        bio: 'Peter Maina is a financial planning expert who helps patients navigate the financial challenges of cancer treatment.',
        hasAppointments: false,
      },
      'Beauty Specialist Faith Wambui': {
        name: 'Faith Wambui',
        specialty: 'Oncology Beauty Specialist',
        hospital: 'Look Good Feel Better Kenya',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20beauty%20specialist%20portrait%20smiling%20warm%20friendly&width=200&height=200&seq=hcp6&orientation=squarish',
        bio: 'Faith Wambui specializes in beauty care for cancer patients, helping them maintain confidence during treatment.',
        hasAppointments: false,
      },
      'Healthcare Policy Expert James Mutua': {
        name: 'James Mutua',
        specialty: 'Healthcare Policy Expert',
        hospital: 'Ministry of Health',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20male%20healthcare%20policy%20expert%20portrait%20smiling%20warm%20friendly%20business%20suit&width=200&height=200&seq=hcp7&orientation=squarish',
        bio: 'James Mutua is a healthcare policy expert with extensive knowledge of Kenya\'s health insurance systems and patient rights.',
        hasAppointments: false,
      },
      'Tax Consultant Anne Njoroge': {
        name: 'Anne Njoroge',
        specialty: 'Tax Consultant',
        hospital: 'KRA Certified Consultant',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20tax%20consultant%20portrait%20smiling%20warm%20friendly%20business%20suit&width=200&height=200&seq=hcp8&orientation=squarish',
        bio: 'Anne Njoroge is a certified tax consultant specializing in disability tax benefits and exemptions in Kenya.',
        hasAppointments: false,
      },
      'Community Coordinator Lucy Akinyi': {
        name: 'Lucy Akinyi',
        specialty: 'Community Health Coordinator',
        hospital: 'Kenya Cancer Association',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20community%20coordinator%20portrait%20smiling%20warm%20friendly&width=200&height=200&seq=hcp9&orientation=squarish',
        bio: 'Lucy Akinyi coordinates community support programs for cancer patients and caregivers across Kenya.',
        hasAppointments: false,
      },
    };
    return authors[authorName] || null;
  };

  const authorData = getAuthorData(resource?.author || '');

  // Related articles
  const relatedArticles = [
    {
      id: 10,
      title: 'Managing Side Effects of Cancer Treatment',
      category: 'Medical',
      image: 'https://readdy.ai/api/search-image?query=medical%20care%20cancer%20treatment%20side%20effects%20management%20healthcare%20professional%20patient%20support&width=400&height=250&seq=rel1&orientation=landscape',
      readTime: '8 min read',
    },
    {
      id: 11,
      title: 'Emotional Support During Cancer Journey',
      category: 'Mental Health',
      image: 'https://readdy.ai/api/search-image?query=emotional%20support%20counseling%20cancer%20patient%20mental%20health%20therapy%20session&width=400&height=250&seq=rel2&orientation=landscape',
      readTime: '6 min read',
    },
    {
      id: 12,
      title: 'Exercise and Physical Activity Guidelines',
      category: 'Physical Health',
      image: 'https://readdy.ai/api/search-image?query=gentle%20exercise%20cancer%20patients%20physical%20activity%20wellness%20fitness&width=400&height=250&seq=rel3&orientation=landscape',
      readTime: '7 min read',
    },
    {
      id: 13,
      title: 'Understanding Your Treatment Options',
      category: 'Medical',
      image: 'https://readdy.ai/api/search-image?query=doctor%20explaining%20treatment%20options%20cancer%20patient%20consultation%20medical%20discussion&width=400&height=250&seq=rel4&orientation=landscape',
      readTime: '10 min read',
    },
  ];

  // Article content for Kenya Income Tax Exemption for PWD
  const pwdTaxArticle = `
    <h1>Kenya Income Tax Exemption for Persons with Disabilities</h1>
    
    <p class="intro">Understanding your rights and benefits under the Kenyan Income Tax Act is crucial for persons with disabilities (PWDs). This comprehensive guide outlines the tax exemptions available and how to access them.</p>

    <h2>Legal Framework</h2>
    <p>The Income Tax Act (Cap 470) of Kenya provides specific provisions for tax relief to persons with disabilities. These provisions are designed to reduce the financial burden and promote economic inclusion of PWDs in society.</p>

    <h2>Who Qualifies?</h2>
    <p>According to the Persons with Disabilities Act, 2003, a person with disability is defined as someone with a physical, sensory, mental or other impairment that has substantial and long-term adverse effects on their ability to carry out normal day-to-day activities.</p>

    <h3>Categories of Disability Covered:</h3>
    <ul>
      <li><strong>Physical disabilities:</strong> Mobility impairments, amputations, paralysis</li>
      <li><strong>Visual impairments:</strong> Blindness, low vision</li>
      <li><strong>Hearing impairments:</strong> Deafness, hearing loss</li>
      <li><strong>Mental disabilities:</strong> Intellectual disabilities, learning disabilities</li>
      <li><strong>Chronic illnesses:</strong> Conditions that substantially limit major life activities</li>
    </ul>

    <h2>Tax Exemption Benefits</h2>
    
    <h3>1. Personal Relief</h3>
    <p>Persons with disabilities are entitled to an enhanced personal relief of <strong>KES 28,800 per annum</strong> (KES 2,400 per month), which is higher than the standard personal relief of KES 28,800 for able-bodied persons.</p>

    <h3>2. Disability Exemption</h3>
    <p>An additional tax relief of <strong>KES 1,800 per month (KES 21,600 per annum)</strong> is granted to employees with disabilities. This is in addition to the personal relief.</p>

    <h3>3. Insurance Relief</h3>
    <p>PWDs can claim insurance relief on premiums paid for education or medical insurance policies, up to a maximum of <strong>KES 5,000 per month</strong>.</p>

    <h3>4. Medical Expenses</h3>
    <p>Actual medical expenses incurred by a PWD are allowed as a deduction, provided they are supported by receipts from registered medical practitioners or institutions.</p>

    <h2>How to Apply for Tax Exemption</h2>

    <h3>Step 1: Obtain a Disability Certificate</h3>
    <p>Visit the National Council for Persons with Disabilities (NCPWD) offices in your county to apply for a disability certificate. You will need:</p>
    <ul>
      <li>National ID or birth certificate</li>
      <li>Medical assessment form (Form NCPWD 1) completed by a registered medical practitioner</li>
      <li>Two passport-size photographs</li>
      <li>Application fee (currently KES 50)</li>
    </ul>

    <h3>Step 2: Register with KRA</h3>
    <p>If you don't have a KRA PIN, register at any Huduma Centre or KRA office. Bring your disability certificate along with your national ID.</p>

    <h3>Step 3: Inform Your Employer</h3>
    <p>Submit a copy of your disability certificate to your employer's HR or payroll department. They will update your tax status to ensure you receive the appropriate exemptions.</p>

    <h3>Step 4: File Annual Returns</h3>
    <p>When filing your annual tax returns through iTax, ensure you claim all eligible reliefs and exemptions. Attach scanned copies of your disability certificate and medical expense receipts.</p>

    <h2>Additional Benefits for PWDs</h2>

    <h3>VAT Exemptions</h3>
    <p>The VAT Act provides exemptions on:</p>
    <ul>
      <li>Assistive devices (wheelchairs, hearing aids, prosthetics)</li>
      <li>Specialized vehicles adapted for PWDs</li>
      <li>Educational materials in Braille or audio format</li>
      <li>Medical equipment specifically for PWDs</li>
    </ul>

    <h3>Import Duty Exemptions</h3>
    <p>PWDs are exempt from paying import duty on:</p>
    <ul>
      <li>Motor vehicles adapted for use by PWDs</li>
      <li>Assistive devices and equipment</li>
      <li>Specialized medical equipment</li>
    </ul>

    <h2>Important Considerations</h2>

    <h3>Documentation</h3>
    <p>Always maintain proper documentation including:</p>
    <ul>
      <li>Valid disability certificate (renewable every 5 years)</li>
      <li>Medical expense receipts</li>
      <li>Insurance premium payment receipts</li>
      <li>Employment contracts showing disability status</li>
    </ul>

    <h3>Renewal</h3>
    <p>Disability certificates are typically valid for 5 years and must be renewed. Start the renewal process 3 months before expiry to avoid gaps in your tax benefits.</p>

    <h2>Common Challenges and Solutions</h2>

    <h3>Challenge 1: Employer Not Implementing Exemptions</h3>
    <p><strong>Solution:</strong> Contact KRA directly through their customer care or visit your nearest tax office with your disability certificate and employment details.</p>

    <h3>Challenge 2: Delayed Certificate Processing</h3>
    <p><strong>Solution:</strong> Follow up with NCPWD offices regularly. The process should take 2-4 weeks. You can also apply online through the NCPWD portal.</p>

    <h3>Challenge 3: Claiming Medical Expenses</h3>
    <p><strong>Solution:</strong> Ensure all medical receipts are from registered practitioners and facilities. Keep digital copies for easy submission during tax filing.</p>

    <h2>Resources and Support</h2>

    <h3>Key Contacts:</h3>
    <ul>
      <li><strong>National Council for Persons with Disabilities:</strong> +254 20 2727 763</li>
      <li><strong>KRA Customer Care:</strong> +254 20 4 999 999 / 0711 099 999</li>
      <li><strong>KRA Email:</strong> callcentre@kra.go.ke</li>
    </ul>

    <h3>Useful Websites:</h3>
    <ul>
      <li>NCPWD: www.ncpwd.go.ke</li>
      <li>KRA iTax Portal: itax.kra.go.ke</li>
      <li>Ministry of Labour and Social Protection: www.labour.go.ke</li>
    </ul>

    <h2>Conclusion</h2>
    <p>The tax exemptions for persons with disabilities in Kenya represent an important step toward economic inclusion and equality. By understanding and claiming these benefits, PWDs can significantly reduce their tax burden and improve their financial wellbeing.</p>

    <p>Remember to keep all documentation up to date, file your returns on time, and don't hesitate to seek assistance from KRA or disability advocacy organizations if you encounter challenges.</p>
  `;

  // SHA Article
  const shaArticle = `
    <h1>Understanding Kenya's Social Health Authority (SHA)</h1>
    
    <p class="intro">Kenya's healthcare system underwent a major transformation in late 2024 with the introduction of the Social Health Authority (SHA), replacing the National Hospital Insurance Fund (NHIF). This comprehensive guide explains everything you need to know about SHA, from registration to accessing healthcare services.</p>

    <h2>What is SHA (Social Health Authority)?</h2>
    <p>The Social Health Authority (SHA) is Kenya's new universal health coverage system that replaced the National Hospital Insurance Fund (NHIF) in late 2024. SHA operates under the Social Health Insurance Fund (SHIF) to provide comprehensive healthcare coverage to all Kenyans through an income-based contribution system.</p>

    <h2>Key Differences from NHIF</h2>
    <p>Unlike NHIF which had limited coverage and relied heavily on employment status, SHA offers broader benefits including outpatient care, dental services, optical care, and specialized funds for chronic and critical illnesses. The system aims for equitable access through mandatory contributions with government subsidies for low-income households.</p>

    <h2>Who is Eligible?</h2>
    <p>All Kenyan citizens and legal residents are eligible for SHA coverage. The system is mandatory for all employed individuals, with contributions deducted directly from salaries. Self-employed individuals and informal sector workers must register and contribute based on their declared income. Vulnerable populations receive government-subsidized coverage.</p>

    <h2>Coverage and Benefits</h2>
    <p>SHA provides comprehensive coverage including:</p>
    <ul>
      <li>Outpatient and inpatient services</li>
      <li>Emergency care</li>
      <li>Maternity services</li>
      <li>Surgical procedures</li>
      <li>Cancer treatment and chemotherapy</li>
      <li>Chronic disease management (diabetes, hypertension, etc.)</li>
      <li>Mental health services</li>
      <li>Dental care</li>
      <li>Optical services</li>
      <li>Diagnostic tests and imaging</li>
      <li>Prescription medications</li>
      <li>Rehabilitation services</li>
    </ul>

    <h2>Contribution Rates</h2>
    <p>Contributions are income-based at 2.75% of gross monthly salary for employed individuals. The employer matches this contribution. Self-employed individuals contribute based on declared income. Minimum monthly contribution is KES 300, with no maximum cap. Households earning below the poverty line receive full government subsidies.</p>

    <h2>How to Register</h2>
    <p>Registration can be done online through the SHA portal (sha.go.ke), at SHA offices nationwide, through your employer for salaried workers, or via mobile USSD code. Required documents include:</p>
    <ul>
      <li>National ID or birth certificate</li>
      <li>KRA PIN</li>
      <li>Proof of income (payslip or business registration)</li>
      <li>Mobile phone number for M-PESA payments</li>
    </ul>

    <h2>Accessing Healthcare Services</h2>
    <p>Once registered, you receive a SHA card or digital ID. Visit any accredited healthcare facility (public or private) and present your SHA card. Services are cashless at the point of care - no upfront payment required. For specialized treatments, obtain a referral from a primary care provider. Emergency services are available without prior authorization.</p>

    <h2>Payment Methods</h2>
    <p>Contributions can be paid through:</p>
    <ul>
      <li>M-PESA Paybill</li>
      <li>Bank transfers</li>
      <li>Direct salary deduction for employed individuals</li>
      <li>At SHA offices</li>
    </ul>
    <p>Payment reminders are sent via SMS. Late payments may result in temporary suspension of benefits, but coverage is restored immediately upon payment.</p>

    <h2>Special Provisions for Cancer Patients</h2>
    <p>SHA provides comprehensive cancer coverage including:</p>
    <ul>
      <li>Chemotherapy and radiation therapy</li>
      <li>Surgical oncology procedures</li>
      <li>Cancer medications</li>
      <li>Diagnostic imaging and biopsies</li>
      <li>Palliative care services</li>
      <li>Psychosocial support</li>
    </ul>
    <p>Cancer patients may qualify for additional support through the Critical Illness Fund for expensive treatments not fully covered by standard benefits.</p>

    <h2>Getting Help</h2>
    <p>For assistance with SHA registration, claims, or general inquiries:</p>
    <ul>
      <li>Call the SHA helpline at 0800-720-720 (toll-free)</li>
      <li>Visit www.sha.go.ke</li>
      <li>Email info@sha.go.ke</li>
      <li>Visit your nearest SHA office</li>
    </ul>
    <p>Customer service is available Monday-Friday, 8am-5pm.</p>
  `;

  // Breast Cancer Stages Article
  const breastCancerArticle = `
    <h1>Understanding Breast Cancer Stages</h1>
    
    <p class="intro">Cancer staging is a way of describing the size of a cancer and how far it has grown. Understanding breast cancer stages is crucial for determining the best treatment plan and predicting outcomes. This guide explains the different stages and what they mean for your journey.</p>

    <h2>What Are Cancer Stages?</h2>
    <p>Cancer staging is a way of describing the size of a cancer and how far it has grown. Breast cancer is staged from 0 to 4, with stage 0 being the earliest and stage 4 being the most advanced. Staging helps doctors determine the most appropriate treatment and predict prognosis.</p>

    <h2>Stage 0 (Carcinoma in Situ)</h2>
    <p>At this stage, abnormal cells are present but have not spread to nearby tissue. This is considered pre-cancer or non-invasive cancer. There are two types:</p>
    <ul>
      <li><strong>Ductal Carcinoma in Situ (DCIS):</strong> Abnormal cells are found in the lining of a breast duct</li>
      <li><strong>Lobular Carcinoma in Situ (LCIS):</strong> Abnormal cells are found in the lobules of the breast</li>
    </ul>
    <p><strong>Treatment:</strong> Usually involves surgery (lumpectomy or mastectomy) and may include radiation therapy. Hormone therapy may be recommended for hormone receptor-positive cancers.</p>

    <h2>Stage 1</h2>
    <p>The cancer is small and has not spread beyond the breast or has spread to a small number of nearby lymph nodes.</p>
    <ul>
      <li><strong>Stage 1A:</strong> Tumor is 2cm or smaller and has not spread to lymph nodes</li>
      <li><strong>Stage 1B:</strong> Small clusters of cancer cells (0.2mm to 2mm) are found in lymph nodes, with either no tumor in the breast or a tumor smaller than 2cm</li>
    </ul>
    <p><strong>Treatment:</strong> Typically includes surgery (lumpectomy or mastectomy), often followed by radiation therapy. Chemotherapy, hormone therapy, or targeted therapy may be recommended based on tumor characteristics.</p>

    <h2>Stage 2</h2>
    <p>The cancer is larger than in stage 1, or has spread to nearby lymph nodes, or both.</p>
    <ul>
      <li><strong>Stage 2A:</strong> No tumor in the breast but cancer in 1-3 axillary lymph nodes, OR tumor is 2-5cm and has spread to lymph nodes, OR tumor is larger than 5cm but hasn't spread to lymph nodes</li>
      <li><strong>Stage 2B:</strong> Tumor is 2-5cm and has spread to 1-3 axillary lymph nodes, OR tumor is larger than 5cm but hasn't spread to lymph nodes</li>
    </ul>
    <p><strong>Treatment:</strong> Usually involves surgery, radiation therapy, and systemic therapy (chemotherapy, hormone therapy, or targeted therapy) depending on tumor characteristics.</p>

    <h2>Stage 3</h2>
    <p>The cancer is larger and has spread to several nearby lymph nodes or to other tissues near the breast. This is considered locally advanced cancer.</p>
    <ul>
      <li><strong>Stage 3A:</strong> Cancer has spread to 4-9 axillary lymph nodes or has enlarged internal mammary lymph nodes</li>
      <li><strong>Stage 3B:</strong> Tumor has spread to the chest wall or skin of the breast, causing swelling or ulceration</li>
      <li><strong>Stage 3C:</strong> Cancer has spread to 10 or more axillary lymph nodes, or to lymph nodes above or below the collarbone</li>
    </ul>
    <p><strong>Treatment:</strong> Often begins with chemotherapy to shrink the tumor (neoadjuvant therapy), followed by surgery and radiation. Additional systemic therapy may be given after surgery.</p>

    <h2>Stage 4 (Metastatic)</h2>
    <p>The cancer has spread to other parts of the body, most commonly the bones, lungs, liver, or brain. This is also called advanced or metastatic breast cancer.</p>
    <p><strong>Treatment:</strong> Focuses on controlling the cancer and managing symptoms. May include systemic therapy (chemotherapy, hormone therapy, targeted therapy, immunotherapy), radiation therapy for symptom relief, and supportive care. While stage 4 breast cancer is not curable, many people live for years with good quality of life through ongoing treatment.</p>

    <h2>Factors That Affect Staging</h2>
    <p>In addition to tumor size and lymph node involvement, other factors influence staging and treatment decisions:</p>
    <ul>
      <li><strong>Tumor grade:</strong> How abnormal the cancer cells look under a microscope</li>
      <li><strong>Hormone receptor status:</strong> Whether the cancer has receptors for estrogen or progesterone</li>
      <li><strong>HER2 status:</strong> Whether the cancer has too much HER2 protein</li>
      <li><strong>Ki-67 level:</strong> How quickly the cancer cells are dividing</li>
    </ul>

    <h2>Why Staging Matters</h2>
    <p>Understanding your cancer stage helps your healthcare team:</p>
    <ul>
      <li>Determine the most appropriate treatment plan</li>
      <li>Predict your prognosis (likely outcome)</li>
      <li>Identify clinical trials you may be eligible for</li>
      <li>Communicate with other healthcare providers about your cancer</li>
    </ul>
    <p>Remember that every person's cancer is unique, and staging is just one factor in treatment decisions. Your overall health, age, and personal preferences also play important roles.</p>

    <h2>Living with Your Diagnosis</h2>
    <p>Receiving a cancer diagnosis and learning about staging can be overwhelming. Remember:</p>
    <ul>
      <li>Take time to process the information</li>
      <li>Ask your healthcare team questions</li>
      <li>Seek support from family, friends, or support groups</li>
      <li>Focus on what you can control</li>
      <li>Take care of your physical and emotional health</li>
    </ul>
  `;

  // Nutrition Article
  const nutritionArticle = `
    <h1>Nutrition During Chemotherapy</h1>
    
    <p class="intro">Proper nutrition during chemotherapy is essential for maintaining strength, supporting your immune system, and helping your body heal. This guide provides practical advice on eating well during treatment and managing common side effects.</p>

    <h2>Why Nutrition Matters During Chemotherapy</h2>
    <p>Good nutrition during chemotherapy helps you:</p>
    <ul>
      <li>Maintain your strength and energy</li>
      <li>Prevent tissue breakdown and rebuild tissue</li>
      <li>Maintain your immune system to fight infection</li>
      <li>Better tolerate treatment side effects</li>
      <li>Recover more quickly between treatments</li>
    </ul>

    <h2>Managing Nausea and Vomiting</h2>
    <p>Nausea is one of the most common side effects of chemotherapy. Here's how to manage it:</p>
    <ul>
      <li>Eat small, frequent meals throughout the day (5-6 small meals instead of 3 large ones)</li>
      <li>Choose bland, easy-to-digest foods like crackers, toast, rice, or bananas</li>
      <li>Avoid strong odors - eat foods cold or at room temperature</li>
      <li>Stay away from greasy, fried, or very spicy foods</li>
      <li>Sip clear liquids slowly throughout the day</li>
      <li>Try ginger tea or ginger candies</li>
      <li>Eat before treatment if possible</li>
      <li>Rest after eating, but don't lie flat for at least 2 hours</li>
    </ul>

    <h2>Staying Hydrated</h2>
    <p>Proper hydration is crucial during chemotherapy:</p>
    <ul>
      <li>Aim for 8-10 glasses of water daily</li>
      <li>Try clear broths, herbal teas, or electrolyte drinks if plain water is difficult</li>
      <li>Suck on ice chips or popsicles</li>
      <li>Avoid caffeine and alcohol as they can cause dehydration</li>
      <li>Watch for signs of dehydration: dark urine, dizziness, dry mouth</li>
    </ul>

    <h2>Protein-Rich Foods</h2>
    <p>Protein helps repair body tissues and maintain muscle mass. Include these protein sources:</p>
    <ul>
      <li><strong>Lean meats:</strong> Chicken, turkey, fish</li>
      <li><strong>Eggs:</strong> Scrambled, boiled, or in omelets</li>
      <li><strong>Dairy:</strong> Milk, yogurt, cheese</li>
      <li><strong>Legumes:</strong> Beans, lentils, chickpeas</li>
      <li><strong>Nuts and seeds:</strong> Almonds, peanut butter, chia seeds</li>
      <li><strong>Protein shakes:</strong> When solid foods are difficult</li>
    </ul>

    <h2>Managing Taste Changes</h2>
    <p>Chemotherapy can alter your sense of taste. Try these tips:</p>
    <ul>
      <li>Use plastic utensils if food tastes metallic</li>
      <li>Rinse your mouth before eating</li>
      <li>Try tart foods like citrus fruits or pickles</li>
      <li>Use herbs and spices to enhance flavor</li>
      <li>Experiment with different temperatures and textures</li>
      <li>Choose foods that look and smell appealing</li>
    </ul>

    <h2>Foods to Boost Your Immune System</h2>
    <p>Support your immune system with these nutrient-rich foods:</p>
    <ul>
      <li><strong>Fruits:</strong> Berries, oranges, apples, bananas</li>
      <li><strong>Vegetables:</strong> Leafy greens, carrots, sweet potatoes, broccoli</li>
      <li><strong>Whole grains:</strong> Brown rice, oats, whole wheat bread</li>
      <li><strong>Healthy fats:</strong> Avocados, olive oil, fatty fish</li>
      <li><strong>Probiotic foods:</strong> Yogurt, kefir (if approved by your doctor)</li>
    </ul>

    <h2>Foods to Avoid</h2>
    <p>Limit or avoid these foods to reduce infection risk when your immune system is compromised:</p>
    <ul>
      <li>Raw or undercooked meats, fish, and eggs</li>
      <li>Unpasteurized dairy products</li>
      <li>Unwashed fruits and vegetables</li>
      <li>Raw sprouts</li>
      <li>Deli meats and soft cheeses (unless heated until steaming)</li>
      <li>Buffet or self-serve foods</li>
    </ul>

    <h2>Managing Diarrhea</h2>
    <p>If you experience diarrhea:</p>
    <ul>
      <li>Eat low-fiber foods: white rice, bananas, applesauce, toast</li>
      <li>Avoid dairy products temporarily</li>
      <li>Stay hydrated with clear liquids</li>
      <li>Eat small, frequent meals</li>
      <li>Avoid greasy, fried, or spicy foods</li>
    </ul>

    <h2>Managing Constipation</h2>
    <p>If you experience constipation:</p>
    <ul>
      <li>Increase fiber gradually: fruits, vegetables, whole grains</li>
      <li>Drink plenty of fluids</li>
      <li>Stay physically active as tolerated</li>
      <li>Try prune juice or warm liquids in the morning</li>
      <li>Talk to your doctor about stool softeners if needed</li>
    </ul>

    <h2>Meal Planning Tips</h2>
    <p>Make eating easier with these strategies:</p>
    <ul>
      <li>Prepare and freeze meals before treatment starts</li>
      <li>Accept help from family and friends with meal preparation</li>
      <li>Keep easy-to-eat snacks on hand</li>
      <li>Eat your largest meal when you feel best (often breakfast)</li>
      <li>Keep a food diary to track what works for you</li>
    </ul>

    <h2>When to Call Your Doctor</h2>
    <p>Contact your healthcare team if you experience:</p>
    <ul>
      <li>Inability to eat or drink for more than 24 hours</li>
      <li>Severe nausea or vomiting despite medication</li>
      <li>Diarrhea lasting more than 2 days</li>
      <li>Signs of dehydration</li>
      <li>Unintended weight loss of more than 5 pounds</li>
      <li>Mouth sores that prevent eating</li>
    </ul>
  `;

  // Financial Planning Article
  const financialArticle = `
    <h1>Financial Planning for Cancer Treatment</h1>
    
    <p class="intro">Cancer treatment can be expensive, but with proper planning and knowledge of available resources, you can manage the financial burden. This guide provides practical tips on managing medical expenses and accessing financial assistance programs in Kenya.</p>

    <h2>Understanding Treatment Costs</h2>
    <p>Cancer treatment costs in Kenya can vary widely depending on:</p>
    <ul>
      <li>Type and stage of cancer</li>
      <li>Treatment plan (surgery, chemotherapy, radiation)</li>
      <li>Healthcare facility (public vs. private)</li>
      <li>Duration of treatment</li>
      <li>Medications and supportive care</li>
    </ul>

    <h2>Insurance Coverage</h2>
    
    <h3>Social Health Authority (SHA)</h3>
    <p>Kenya's SHA provides comprehensive cancer coverage including:</p>
    <ul>
      <li>Chemotherapy and radiation therapy</li>
      <li>Surgical procedures</li>
      <li>Cancer medications</li>
      <li>Diagnostic tests and imaging</li>
      <li>Palliative care</li>
    </ul>
    <p>Ensure you're registered and your contributions are up to date. For expensive treatments, you may qualify for the Critical Illness Fund.</p>

    <h3>Private Insurance</h3>
    <p>If you have private health insurance:</p>
    <ul>
      <li>Review your policy to understand cancer coverage</li>
      <li>Know your annual limits and co-payments</li>
      <li>Get pre-authorization for treatments</li>
      <li>Keep all receipts and documentation</li>
      <li>Appeal denied claims if necessary</li>
    </ul>

    <h2>Government Assistance Programs</h2>
    
    <h3>National Hospital Insurance Fund (NHIF) - Transitioning to SHA</h3>
    <p>While transitioning to SHA, existing NHIF members continue to receive benefits. Ensure smooth transition by:</p>
    <ul>
      <li>Registering for SHA</li>
      <li>Updating your information</li>
      <li>Understanding new benefit structures</li>
    </ul>

    <h3>County Government Support</h3>
    <p>Many county governments offer cancer treatment support:</p>
    <ul>
      <li>Subsidized treatment at county hospitals</li>
      <li>Emergency medical funds</li>
      <li>Transportation assistance</li>
      <li>Contact your county health department for available programs</li>
    </ul>

    <h2>Non-Governmental Organizations (NGOs)</h2>
    <p>Several NGOs provide financial assistance for cancer patients:</p>
    <ul>
      <li><strong>Kenya Cancer Association:</strong> Provides financial support and counseling</li>
      <li><strong>Faraja Cancer Support Trust:</strong> Offers financial assistance and palliative care</li>
      <li><strong>Cancer Care Kenya:</strong> Provides treatment support and advocacy</li>
      <li><strong>Aga Khan Foundation:</strong> Offers subsidized treatment at Aga Khan hospitals</li>
    </ul>

    <h2>Creating a Financial Plan</h2>
    
    <h3>Step 1: Assess Your Situation</h3>
    <ul>
      <li>Calculate total expected treatment costs</li>
      <li>Review your insurance coverage</li>
      <li>List your income and expenses</li>
      <li>Identify available savings and assets</li>
    </ul>

    <h3>Step 2: Reduce Expenses</h3>
    <ul>
      <li>Cut non-essential spending</li>
      <li>Negotiate payment plans with healthcare providers</li>
      <li>Ask about generic medications</li>
      <li>Compare costs at different facilities</li>
    </ul>

    <h3>Step 3: Increase Income</h3>
    <ul>
      <li>Explore disability benefits</li>
      <li>Consider part-time work if able</li>
      <li>Rent out unused space or assets</li>
      <li>Seek help from family and friends</li>
    </ul>

    <h2>Fundraising Options</h2>
    
    <h3>Community Fundraising (Harambee)</h3>
    <p>Traditional community fundraising remains effective:</p>
    <ul>
      <li>Organize a fundraising event</li>
      <li>Reach out to your community, church, or workplace</li>
      <li>Be transparent about your needs</li>
      <li>Keep donors updated on your progress</li>
    </ul>

    <h3>Online Crowdfunding</h3>
    <p>Digital platforms can reach a wider audience:</p>
    <ul>
      <li>M-Changa: Popular Kenyan crowdfunding platform</li>
      <li>GoFundMe: International platform</li>
      <li>Social media campaigns</li>
      <li>Share your story authentically</li>
      <li>Provide regular updates</li>
    </ul>

    <h2>Managing Medical Bills</h2>
    
    <h3>Negotiating with Healthcare Providers</h3>
    <ul>
      <li>Ask for itemized bills</li>
      <li>Question any charges you don't understand</li>
      <li>Request discounts for upfront payment</li>
      <li>Negotiate payment plans</li>
      <li>Ask about financial assistance programs</li>
    </ul>

    <h3>Keeping Records</h3>
    <ul>
      <li>Save all medical bills and receipts</li>
      <li>Keep insurance correspondence</li>
      <li>Document all payments</li>
      <li>Track mileage for medical appointments (may be tax-deductible)</li>
    </ul>

    <h2>Tax Benefits</h2>
    <p>Medical expenses may provide tax relief:</p>
    <ul>
      <li>Keep receipts from registered medical practitioners</li>
      <li>Claim medical expenses on your annual tax return</li>
      <li>If you have a disability certificate, claim additional exemptions</li>
      <li>Consult with KRA or a tax professional</li>
    </ul>

    <h2>Employment Considerations</h2>
    
    <h3>Know Your Rights</h3>
    <ul>
      <li>Understand your employment contract</li>
      <li>Know your sick leave entitlements</li>
      <li>Communicate with your employer about your needs</li>
      <li>Request flexible work arrangements if possible</li>
    </ul>

    <h3>Disability Benefits</h3>
    <ul>
      <li>Apply for a disability certificate if eligible</li>
      <li>Check if your employer offers disability insurance</li>
      <li>Explore NSSF disability benefits</li>
    </ul>

    <h2>Long-Term Financial Planning</h2>
    <ul>
      <li>Build an emergency fund when possible</li>
      <li>Review and update your insurance coverage</li>
      <li>Consider life insurance for your family's future</li>
      <li>Create or update your will</li>
      <li>Plan for ongoing medical expenses</li>
    </ul>

    <h2>Resources and Support</h2>
    
    <h3>Financial Counseling</h3>
    <ul>
      <li>Many hospitals have financial counselors</li>
      <li>NGOs often provide financial planning assistance</li>
      <li>Seek help from social workers</li>
    </ul>

    <h3>Key Contacts</h3>
    <ul>
      <li><strong>SHA Helpline:</strong> 0800-720-720</li>
      <li><strong>Kenya Cancer Association:</strong> +254 20 2710779</li>
      <li><strong>Faraja Cancer Support:</strong> +254 722 541414</li>
      <li><strong>KRA Customer Care:</strong> +254 20 4 999 999</li>
    </ul>

    <h2>Emotional Impact of Financial Stress</h2>
    <p>Financial worries can affect your wellbeing:</p>
    <ul>
      <li>Talk openly with your family about finances</li>
      <li>Seek counseling if financial stress becomes overwhelming</li>
      <li>Join support groups to share experiences</li>
      <li>Focus on what you can control</li>
      <li>Remember that your health is the priority</li>
    </ul>
  `;

  // Hair Care Article
  const hairCareArticle = `
    <h1>Hair Care During Cancer Treatment</h1>
    
    <p class="intro">Hair loss is one of the most visible side effects of cancer treatment, affecting not just your appearance but also your emotional wellbeing. This guide provides practical tips for managing hair loss and caring for your scalp during treatment.</p>

    <h2>Understanding Hair Loss During Treatment</h2>
    <p>Not all cancer treatments cause hair loss. Chemotherapy is the most common cause, but radiation therapy to the head can also result in hair loss in the treated area. The extent of hair loss depends on:</p>
    <ul>
      <li>Type of chemotherapy drugs used</li>
      <li>Dosage and treatment schedule</li>
      <li>Individual response to treatment</li>
      <li>Combination of treatments</li>
    </ul>
    <p>Hair loss typically begins 2-3 weeks after starting chemotherapy and may affect scalp hair, eyebrows, eyelashes, and body hair.</p>

    <h2>Before Treatment Begins</h2>
    
    <h3>Preparing Your Hair</h3>
    <ul>
      <li>Consider cutting your hair short - it gives you control</li>
      <li>Avoid chemical treatments (coloring, perming, relaxing) for several weeks before treatment</li>
      <li>Use gentle, moisturizing shampoos and conditioners</li>
      <li>Avoid heat styling tools</li>
      <li>Take photos if you plan to match your natural hair color later</li>
    </ul>

    <h3>Exploring Head Covering Options</h3>
    <ul>
      <li>Shop for wigs, scarves, or hats before hair loss begins</li>
      <li>Try different styles to find what makes you comfortable</li>
      <li>Consider having a wig styled to match your natural hair</li>
      <li>Look into insurance coverage for wigs (some policies cover them as prosthetics)</li>
    </ul>

    <h2>During Hair Loss</h2>
    
    <h3>Managing the Process</h3>
    <ul>
      <li>Some people prefer to shave their head once hair starts falling out - it gives you control</li>
      <li>Use a gentle touch when washing remaining hair</li>
      <li>Sleep on a satin or silk pillowcase to reduce friction</li>
      <li>Keep a lint roller handy for clothing</li>
      <li>Place a towel on your pillow to catch falling hair</li>
    </ul>

    <h3>Scalp Care</h3>
    <ul>
      <li>Keep your scalp clean with gentle, fragrance-free shampoo</li>
      <li>Moisturize daily with unscented lotion or oil</li>
      <li>Protect from sun exposure - wear hats or use sunscreen (SPF 30+)</li>
      <li>Keep your head warm in cold weather</li>
      <li>Avoid scratching if your scalp feels itchy</li>
    </ul>

    <h2>Head Covering Options</h2>
    
    <h3>Wigs</h3>
    <p><strong>Pros:</strong> Most natural-looking option, variety of styles available</p>
    <p><strong>Tips:</strong></p>
    <ul>
      <li>Synthetic wigs are more affordable and easier to maintain</li>
      <li>Human hair wigs look more natural but require more care</li>
      <li>Get your wig before hair loss to match your style</li>
      <li>Have it professionally fitted and styled</li>
      <li>Use wig tape or clips for security</li>
    </ul>

    <h3>Scarves and Turbans</h3>
    <p><strong>Pros:</strong> Comfortable, affordable, many styling options</p>
    <p><strong>Tips:</strong></p>
    <ul>
      <li>Choose soft, breathable fabrics like cotton or bamboo</li>
      <li>Learn different tying techniques</li>
      <li>Pre-tied options are available for convenience</li>
      <li>Layer scarves for added volume</li>
    </ul>

    <h3>Hats and Caps</h3>
    <p><strong>Pros:</strong> Easy to wear, casual style</p>
    <p><strong>Tips:</strong></p>
    <ul>
      <li>Look for soft, stretchy materials</li>
      <li>Choose hats with wide brims for sun protection</li>
      <li>Sleep caps can keep your head warm at night</li>
    </ul>

    <h3>Going Bare</h3>
    <p>Some people choose not to cover their head. If this feels right for you:</p>
    <ul>
      <li>Embrace your choice confidently</li>
      <li>Protect your scalp from sun and cold</li>
      <li>Moisturize regularly</li>
      <li>Consider makeup to define eyebrows if desired</li>
    </ul>

    <h2>Eyebrows and Eyelashes</h2>
    <p>When they fall out:</p>
    <ul>
      <li>Use eyebrow pencils or powder to draw natural-looking brows</li>
      <li>Try eyebrow stencils for easier application</li>
      <li>Consider semi-permanent eyebrow tattoos (after consulting your doctor)</li>
      <li>Use false eyelashes if desired</li>
      <li>Wear sunglasses to protect eyes (eyelashes normally protect from dust and debris)</li>
    </ul>

    <h2>Emotional Support</h2>
    <p>Hair loss can be emotionally challenging:</p>
    <ul>
      <li>Allow yourself to grieve the loss</li>
      <li>Talk about your feelings with loved ones or a counselor</li>
      <li>Seek support from family, friends, or support groups</li>
      <li>Focus on your inner strength and beauty</li>
      <li>Do what makes you feel comfortable and confident</li>
    </ul>

    <h2>Hair Regrowth</h2>
    <p>Hair typically begins to grow back 3-6 months after treatment ends:</p>
    <ul>
      <li>New hair may be different in texture or color initially</li>
      <li>It may grow back curly even if it was straight before (or vice versa)</li>
      <li>Be patient - it takes time to return to normal</li>
      <li>Continue gentle hair care practices</li>
      <li>Avoid harsh chemicals for several months</li>
      <li>Trim regularly to maintain healthy growth</li>
    </ul>

    <h2>Caring for Regrowing Hair</h2>
    <ul>
      <li>Use gentle, sulfate-free shampoos</li>
      <li>Avoid heat styling initially</li>
      <li>Be patient with styling - short hair has limited options</li>
      <li>Consider a short, stylish cut as it grows</li>
      <li>Protect from sun damage</li>
      <li>Maintain a healthy diet to support hair growth</li>
    </ul>

    <h2>Products to Avoid</h2>
    <p>During treatment and early regrowth, avoid:</p>
    <ul>
      <li>Harsh chemical treatments (perms, relaxers, dyes)</li>
      <li>Products with strong fragrances</li>
      <li>Alcohol-based products that dry the scalp</li>
      <li>Tight hairstyles that pull on new hair</li>
    </ul>

    <h2>Where to Find Support</h2>
    <ul>
      <li><strong>Look Good Feel Better:</strong> Free workshops on appearance-related side effects</li>
      <li><strong>Cancer support groups:</strong> Connect with others experiencing hair loss</li>
      <li><strong>Hospital social workers:</strong> Can provide resources and referrals</li>
      <li><strong>Online communities:</strong> Share experiences and tips</li>
    </ul>

    <h2>Financial Assistance</h2>
    <ul>
      <li>Check if your insurance covers wigs or head coverings</li>
      <li>Some NGOs provide free wigs to cancer patients</li>
      <li>Look for wig banks or donation programs</li>
      <li>Ask your healthcare team about available resources</li>
    </ul>
  `;

  // Get the appropriate article based on resource ID
  const getArticleContent = () => {
    if (!resource) return '';
    
    switch (resource.id) {
      case 1:
        return breastCancerArticle;
      case 2:
        return nutritionArticle;
      case 5:
        return financialArticle;
      case 6:
        return hairCareArticle;
      case 7:
        return shaArticle;
      case 8:
        return pwdTaxArticle;
      default:
        return '';
    }
  };

  const articleContent = getArticleContent();

  // Get estimated read time based on resource
  const getReadTime = () => {
    const readTimes: { [key: number]: string } = {
      1: '12 min read',
      2: '10 min read',
      5: '15 min read',
      6: '11 min read',
      7: '13 min read',
      8: '14 min read',
    };
    return readTimes[resource?.id] || '10 min read';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div 
        className="fixed top-0 left-0 right-0 bg-white z-50 px-4 flex items-center justify-between"
        style={{ 
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          height: '44px'
        }}
      >
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        >
          <i className="ri-arrow-left-line text-lg" style={{ color: '#003F7F' }}></i>
        </button>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsBookmarked(!isBookmarked)}
            className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            <i 
              className={`${isBookmarked ? 'ri-bookmark-fill' : 'ri-bookmark-line'} text-lg`}
              style={{ color: isBookmarked ? '#FF1493' : '#003F7F' }}
            ></i>
          </button>
          <button
            onClick={() => setShowShareOptions(true)}
            className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            <i className="ri-share-line text-lg" style={{ color: '#003F7F' }}></i>
          </button>
          <button
            onClick={() => setShowComments(!showComments)}
            className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            <i className="ri-chat-3-line text-lg" style={{ color: '#003F7F' }}></i>
          </button>
        </div>
      </div>

      {/* Content */}
      {!showComments ? (
        <div className="pt-14 pb-8">
          {/* Hero Image */}
          {resource?.type === 'Article' && (
            <div className="relative h-56 mb-4">
              <img alt={resource.title} className="w-full h-full object-cover object-top" src={resource.image} />
            </div>
          )}

          {/* Video Player */}
          {resource?.type === 'Video' && (
            <div className="relative h-56 mb-4 bg-black">
              <img alt={resource.title} className="w-full h-full object-cover object-top" src={resource.image} />
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-16 h-16 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-all"
                  style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
                >
                  <i className={`${isPlaying ? 'ri-pause-fill' : 'ri-play-fill'} text-3xl text-white`}></i>
                </button>
              </div>
              {/* Video Controls */}
              <div className="absolute bottom-0 left-0 right-0 p-3" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-white">{formatTime(currentTime)}</span>
                  <div className="flex-1 h-1 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.3)' }}>
                    <div className="h-full rounded-full" style={{ backgroundColor: '#FF1493', width: '30%' }}></div>
                  </div>
                  <span className="text-xs text-white">{formatTime(duration || 600)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button className="w-7 h-7 flex items-center justify-center cursor-pointer">
                      <i className="ri-volume-up-line text-white text-base"></i>
                    </button>
                    <button 
                      onClick={() => setShowSpeedOptions(!showSpeedOptions)}
                      className="px-2 py-1 rounded text-xs text-white cursor-pointer"
                      style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
                    >
                      {playbackSpeed}x
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setShowQualityOptions(!showQualityOptions)}
                      className="px-2 py-1 rounded text-xs text-white cursor-pointer"
                      style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
                    >
                      {videoQuality}
                    </button>
                    <button className="w-7 h-7 flex items-center justify-center cursor-pointer">
                      <i className="ri-fullscreen-line text-white text-base"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Audio Player */}
          {resource?.type === 'Audio' && (
            <div className="mx-4 mb-4 mt-4">
              <div className="rounded-2xl p-4" style={{ backgroundColor: '#F9F9F9' }}>
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    alt={resource.title}
                    className="w-16 h-16 rounded-lg object-cover"
                    src={resource.image}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold mb-1 truncate" style={{ color: '#003F7F' }}>{resource.title}</h3>
                    <p className="text-xs truncate" style={{ color: '#666666' }}>{resource.author}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs" style={{ color: '#666666' }}>{formatTime(currentTime)}</span>
                  <div className="flex-1 h-1.5 rounded-full" style={{ backgroundColor: '#E0E0E0' }}>
                    <div className="h-full rounded-full" style={{ backgroundColor: '#FF1493', width: '45%' }}></div>
                  </div>
                  <span className="text-xs" style={{ color: '#666666' }}>{formatTime(duration || 1800)}</span>
                </div>
                <div className="flex items-center justify-center gap-4">
                  <button className="w-9 h-9 flex items-center justify-center cursor-pointer">
                    <i className="ri-skip-back-fill text-xl" style={{ color: '#003F7F' }}></i>
                  </button>
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-12 h-12 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-all"
                    style={{ backgroundColor: '#FF1493' }}
                  >
                    <i className={`${isPlaying ? 'ri-pause-fill' : 'ri-play-fill'} text-2xl text-white`}></i>
                  </button>
                  <button className="w-9 h-9 flex items-center justify-center cursor-pointer">
                    <i className="ri-skip-forward-fill text-xl" style={{ color: '#003F7F' }}></i>
                  </button>
                  <button 
                    onClick={() => setShowSpeedOptions(!showSpeedOptions)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap"
                    style={{ backgroundColor: '#E0E0E0', color: '#003F7F' }}
                  >
                    {playbackSpeed}x
                  </button>
                </div>
                {resource?.type === 'Audio' && (
                  <button
                    onClick={() => setShowTranscript(!showTranscript)}
                    className="w-full mt-3 py-2 rounded-lg text-xs font-semibold cursor-pointer active:scale-98 transition-all"
                    style={{ backgroundColor: '#E0F2FE', color: '#003F7F' }}
                  >
                    {showTranscript ? 'Hide Transcript' : 'Show Transcript'}
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="px-4">
            {/* Title and Meta */}
            <h1 className="text-xl font-bold mb-2" style={{ color: '#003F7F' }}>{resource?.title}</h1>
            <div className="flex items-center gap-3 mb-4 text-xs" style={{ color: '#9CA3AF' }}>
              <span>{getReadTime()}</span>
              <span>•</span>
              <span>{resource?.views} views</span>
              {resource?.type === 'Video' && (
                <>
                  <span>•</span>
                  <span>Uploaded Jan 15, 2025</span>
                </>
              )}
            </div>

            {/* HCP Author Card */}
            {authorData && (
              <div 
                className="rounded-2xl p-4 mb-6"
                style={{ backgroundColor: '#F9F9F9' }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <img 
                    src={authorData.avatar}
                    alt={authorData.name}
                    className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold mb-0.5" style={{ color: '#003F7F' }}>{authorData.name}</h3>
                    <p className="text-xs mb-0.5" style={{ color: '#666666' }}>{authorData.specialty}</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>{authorData.hospital}</p>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/hcp-profile')}
                  className="w-full py-2 rounded-lg text-xs font-semibold cursor-pointer active:scale-98 transition-all whitespace-nowrap"
                  style={{ backgroundColor: '#E0F2FE', color: '#003F7F' }}
                >
                  View Profile
                </button>
              </div>
            )}

            {/* Transcript for Audio */}
            {resource?.type === 'Audio' && showTranscript && (
              <div 
                className="rounded-2xl p-4 mb-6"
                style={{ backgroundColor: '#F9F9F9' }}
              >
                <h3 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Transcript</h3>
                <p className="text-xs leading-relaxed" style={{ color: '#666666' }}>
                  Welcome to today's episode on nutrition during chemotherapy. Proper nutrition is essential for maintaining strength and supporting your immune system during cancer treatment. In this episode, we'll discuss practical tips for eating well, managing side effects like nausea, and ensuring you get the nutrients your body needs to heal...
                </p>
              </div>
            )}

            {/* Article Body */}
            {resource?.type === 'Article' && (
              <article 
                className="prose prose-sm max-w-none mb-6"
                dangerouslySetInnerHTML={{ __html: articleContent }}
                style={{
                  '--tw-prose-body': '#666666',
                  '--tw-prose-headings': '#003F7F',
                  '--tw-prose-links': '#FF1493',
                } as any}
              />
            )}

            {/* Video/Audio Description */}
            {(resource?.type === 'Video' || resource?.type === 'Audio') && (
              <div className="mb-6">
                <h2 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>Description</h2>
                <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>
                  {resource?.description}
                </p>
              </div>
            )}

            {/* About the Author */}
            {authorData && resource?.type === 'Article' && (
              <div 
                className="rounded-2xl p-4 mb-6"
                style={{ backgroundColor: '#F9F9F9' }}
              >
                <h3 className="text-base font-bold mb-3" style={{ color: '#003F7F' }}>About the Author</h3>
                <div className="flex items-start gap-3">
                  <img 
                    src={authorData.avatar}
                    alt={authorData.name}
                    className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold mb-1" style={{ color: '#003F7F' }}>{authorData.name}</h4>
                    <p className="text-xs leading-relaxed" style={{ color: '#666666' }}>{authorData.bio}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Book Appointment CTA */}
            {authorData?.hasAppointments && (
              <button
                onClick={() => navigate('/appointments/new')}
                className="w-full py-3 rounded-xl text-sm font-bold cursor-pointer active:scale-98 transition-all mb-6 whitespace-nowrap"
                style={{ backgroundColor: '#FF1493', color: '#FFFFFF' }}
              >
                Book Appointment with {authorData.name.split(' ')[1]}
              </button>
            )}

            {/* Related Articles/Videos */}
            <div className="mb-6">
              <h3 className="text-base font-bold mb-3" style={{ color: '#003F7F' }}>
                Related {resource?.type === 'Video' ? 'Videos' : resource?.type === 'Audio' ? 'Episodes' : 'Articles'}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {relatedArticles.map((article) => (
                  <div
                    key={article.id}
                    className="rounded-xl overflow-hidden cursor-pointer active:scale-98 transition-all"
                    style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
                  >
                    <div className="relative h-24">
                      <img alt={article.title} className="w-full h-full object-cover object-top" src={article.image} />
                    </div>
                    <div className="p-2">
                      <span 
                        className="inline-block px-2 py-0.5 rounded-full text-xs font-medium mb-1"
                        style={{ backgroundColor: '#A855F7', color: '#FFFFFF' }}
                      >
                        {article.category}
                      </span>
                      <h4 className="text-xs font-bold mb-1 line-clamp-2" style={{ color: '#003F7F' }}>{article.title}</h4>
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>{article.readTime}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Disclaimer */}
            <div 
              className="rounded-xl p-4 mb-4"
              style={{ backgroundColor: '#FEF3C7', borderLeft: '4px solid #F59E0B' }}
            >
              <p className="text-xs leading-relaxed" style={{ color: '#92400E' }}>
                <strong>Disclaimer:</strong> This content is for educational purposes only and does not replace medical advice from your healthcare provider. Always consult with your doctor or qualified healthcare professional for personalized medical guidance.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="pt-14 flex flex-col h-screen">
          {/* Comments Header */}
          <div className="px-4 py-3 border-b" style={{ borderColor: '#F0F0F0' }}>
            <h2 className="text-base font-bold" style={{ color: '#003F7F' }}>
              Comments ({comments.length})
            </h2>
          </div>

          {/* Comments List */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            {comments.map((comment) => (
              <div key={comment.id} className="mb-4">
                <div className="flex items-start gap-3">
                  <img
                    src={comment.avatar}
                    alt={comment.author}
                    className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-semibold" style={{ color: '#1F2937' }}>
                        {comment.author}
                      </h3>
                      <span className="text-xs" style={{ color: '#9CA3AF' }}>
                        {comment.time}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed mb-2" style={{ color: '#666666', textAlign: 'justify' }}>
                      {comment.text}
                    </p>
                    <button
                      onClick={() => handleLikeComment(comment.id)}
                      className="flex items-center gap-1 cursor-pointer active:scale-95 transition-transform"
                    >
                      <i
                        className={`${likedComments[comment.id] ? 'ri-heart-fill' : 'ri-heart-line'} text-base`}
                        style={{ color: likedComments[comment.id] ? '#EF4444' : '#9CA3AF' }}
                      ></i>
                      <span className="text-xs" style={{ color: '#9CA3AF' }}>
                        {comment.likes + (likedComments[comment.id] ? 1 : 0)}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Comment Input */}
          <div className="border-t p-4" style={{ borderColor: '#F0F0F0' }}>
            <div className="flex gap-2">
              <img
                src="https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=usermood&orientation=squarish"
                alt="You"
                className="w-9 h-9 rounded-full object-cover flex-shrink-0"
              />
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write a comment..."
                  className="flex-1 px-4 py-2.5 border rounded-2xl text-sm focus:outline-none focus:border-pink-500"
                  style={{ borderColor: '#E0E0E0' }}
                />
                <button
                  onClick={handleAddComment}
                  disabled={!newComment.trim()}
                  className="px-4 py-2.5 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                  style={{
                    backgroundColor: newComment.trim() ? '#FF1493' : '#E0E0E0',
                    color: newComment.trim() ? '#FFFFFF' : '#9CA3AF',
                  }}
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Share Options Modal - CONSISTENT DESIGN */}
      {showShareOptions && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-[60]"
            onClick={() => setShowShareOptions(false)}
          ></div>
          <div 
            className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-[60] p-4"
          >
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
            </div>
            <h3 className="text-base font-bold mb-4" style={{ color: '#1F2937' }}>Share Article</h3>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setShowShareOptions(false);
                  // Open share with kins modal (you can implement this)
                }}
                className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-98 transition-all"
                style={{ backgroundColor: '#F9F9F9' }}
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#FFF0F8' }}
                >
                  <i className="ri-user-heart-line text-lg" style={{ color: '#FF1493' }}></i>
                </div>
                <span className="text-sm font-medium" style={{ color: '#1F2937' }}>Share with Kins</span>
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  setShowShareOptions(false);
                  setShowCopySuccess(true);
                  setTimeout(() => setShowCopySuccess(false), 2000);
                }}
                className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-98 transition-all"
                style={{ backgroundColor: '#F9F9F9' }}
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#E0F2FE' }}
                >
                  <i className="ri-file-copy-line text-lg" style={{ color: '#003F7F' }}></i>
                </div>
                <span className="text-sm font-medium" style={{ color: '#1F2937' }}>Copy Link</span>
              </button>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: resource?.title,
                      url: window.location.href
                    }).catch(() => {});
                  }
                  setShowShareOptions(false);
                }}
                className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-98 transition-all"
                style={{ backgroundColor: '#F9F9F9' }}
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#F3F4F6' }}
                >
                  <i className="ri-share-forward-line text-lg" style={{ color: '#666666' }}></i>
                </div>
                <span className="text-sm font-medium" style={{ color: '#1F2937' }}>Share Outside App</span>
              </button>
            </div>
          </div>
        </>
      )}

      {/* Copy Success Toast */}
      {showCopySuccess && (
        <div 
          className="fixed top-20 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full z-[80] flex items-center gap-2"
          style={{ backgroundColor: '#22C55E' }}
        >
          <i className="ri-check-line text-white text-lg"></i>
          <span className="text-sm font-medium text-white">Link copied!</span>
        </div>
      )}

      <style>{`
        article h1 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #003F7F;
          margin-bottom: 1rem;
          line-height: 1.3;
        }
        article h2 {
          font-size: 1.25rem;
          font-weight: 700;
          color: #003F7F;
          margin-top: 2rem;
          margin-bottom: 0.75rem;
        }
        article h3 {
          font-size: 1.1rem;
          font-weight: 600;
          color: #003F7F;
          margin-top: 1.5rem;
          margin-bottom: 0.5rem;
        }
        article p {
          font-size: 0.875rem;
          line-height: 1.7;
          color: #666666;
          margin-bottom: 1rem;
          text-align: justify;
        }
        article p.intro {
          font-size: 1rem;
          font-weight: 500;
          color: #1F2937;
          background-color: #F0F9FF;
          padding: 1rem;
          border-radius: 0.75rem;
          margin-bottom: 1.5rem;
        }
        article ul {
          margin-left: 1.5rem;
          margin-bottom: 1rem;
        }
        article li {
          font-size: 0.875rem;
          line-height: 1.7;
          color: #666666;
          margin-bottom: 0.5rem;
          text-align: justify;
        }
        article strong {
          color: #1F2937;
          font-weight: 600;
        }
        article a {
          color: #FF1493;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
};

export default ResourceReaderPage;
