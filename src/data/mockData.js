export const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Mitchell',
    specialization: 'General & Cosmetic Dentistry',
    qualifications: 'DDS, FAGD - University of Michigan',
    experience_years: 12,
    bio: 'Dr. Sarah Mitchell is a highly skilled dentist with over 12 years of experience in general and cosmetic dentistry. She is passionate about creating beautiful, healthy smiles and believes in gentle, patient-centered care.',
    consultation_fee: 150,
    is_available: true,
    image: null,
    rating: 4.9,
    reviews: 187,
    availability: {
      monday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
      tuesday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
      wednesday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
      thursday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
      friday: ['09:00', '10:00', '11:00'],
    }
  },
  {
    id: 2,
    name: 'Dr. James Wilson',
    specialization: 'Orthodontics & Invisalign',
    qualifications: 'DDS, MS - UCLA School of Dentistry',
    experience_years: 8,
    bio: 'Dr. James Wilson specializes in orthodontics and Invisalign treatment. He is dedicated to helping patients achieve straighter, healthier smiles through advanced orthodontic techniques and personalized care.',
    consultation_fee: 180,
    is_available: true,
    image: null,
    rating: 4.8,
    reviews: 143,
    availability: {
      monday: ['10:00', '11:00', '14:00', '15:00'],
      tuesday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
      wednesday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
      thursday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
      friday: ['09:00', '10:00', '11:00'],
    }
  },
  {
    id: 3,
    name: 'Dr. Emily Park',
    specialization: 'Pediatric Dentistry',
    qualifications: 'DDS, MS - Columbia University',
    experience_years: 6,
    bio: 'Dr. Emily Park is a caring pediatric dentist who loves working with children. She creates a fun, welcoming environment that helps kids feel comfortable and excited about their dental visits.',
    consultation_fee: 130,
    is_available: true,
    image: null,
    rating: 4.9,
    reviews: 98,
    availability: {
      monday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
      wednesday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
      friday: ['09:00', '10:00', '11:00'],
    }
  }
];

export const services = [
  {
    id: 1,
    title: 'General Dentistry',
    category: 'general',
    description: 'Comprehensive dental care including routine check-ups, cleanings, and preventive treatments.',
    benefits: 'Regular examinations, professional cleanings, cavity detection, and preventive care for optimal oral health.',
    icon: 'FaTooth',
    duration: '45 min'
  },
  {
    id: 2,
    title: 'Cosmetic Dentistry',
    category: 'cosmetic',
    description: 'Transform your smile with professional cosmetic dental treatments for a brighter, more confident you.',
    benefits: 'Teeth whitening, porcelain veneers, smile makeovers, and aesthetic dental enhancements.',
    icon: 'FaStar',
    duration: '60 min'
  },
  {
    id: 3,
    title: 'Orthodontics & Invisalign',
    category: 'orthodontics',
    description: 'Straighten your teeth with modern orthodontic solutions including Invisalign clear aligners.',
    benefits: 'Clear aligners, discreet treatment, comfortable fit, and predictable results for straighter teeth.',
    icon: 'FaSmile',
    duration: '45 min'
  },
  {
    id: 4,
    title: 'Pediatric Dentistry',
    category: 'pediatric',
    description: 'Gentle, child-friendly dental care designed to make kids feel comfortable and excited about oral health.',
    benefits: 'Child-friendly environment, preventive care, education, and positive dental experiences for children.',
    price: 100,
    icon: 'FaChild',
    duration: '30 min'
  },
  {
    id: 5,
    title: 'Teeth Whitening',
    category: 'cosmetic',
    description: 'Professional teeth whitening treatments for a brighter, more radiant smile.',
    benefits: 'Safe, effective whitening, immediate results, professional supervision, and long-lasting effects.',
    price: 200,
    icon: 'FaSun',
    duration: '30 min'
  },
  {
    id: 6,
    title: 'Dental Implants',
    category: 'general',
    description: 'Permanent tooth replacement solutions with natural-looking dental implants.',
    benefits: 'Durable, natural-looking, permanent solution, improved function, and enhanced confidence.',
    price: 350,
    icon: 'FaTooth',
    duration: '60 min'
  },
  {
    id: 7,
    title: 'Emergency Dental Care',
    category: 'emergency',
    description: 'Prompt, professional care for dental emergencies including toothaches, fractures, and injuries.',
    benefits: 'Same-day appointments, prompt relief, expert care, and follow-up treatment planning.',
    price: 160,
    icon: 'FaAmbulance',
    duration: '30 min'
  },
  {
    id: 8,
    title: 'Oral Surgery',
    category: 'general',
    description: 'Professional oral surgery services including wisdom teeth removal and extractions.',
    benefits: 'Expert surgical care, sedation options, pain management, and comprehensive post-operative care.',
    price: 280,
    icon: 'FaScalpel',
    duration: '45 min'
  }
];

export const testimonials = [
  {
    id: 1,
    patient_name: 'Michael Thompson',
    content: 'Dr. Mitchell transformed my smile! The team is incredibly professional and made me feel at ease throughout my entire treatment.',
    rating: 5,
    is_visible: true,
    date: '2024-02-15'
  },
  {
    id: 2,
    patient_name: 'Jennifer Davis',
    content: 'Best dental experience I\'ve ever had. My children actually look forward to their appointments. Dr. Park is wonderful with kids!',
    rating: 5,
    is_visible: true,
    date: '2024-02-20'
  },
  {
    id: 3,
    patient_name: 'Robert Chen',
    content: 'Invisalign treatment with Dr. Wilson changed my life. The results are amazing and the process was so easy.',
    rating: 5,
    is_visible: true,
    date: '2024-01-25'
  }
];

export const blogPosts = [
  {
    id: 1,
    title: '5 Tips for Maintaining a Healthy Smile',
    excerpt: 'Essential tips for keeping your teeth and gums healthy between dental visits.',
    content: 'Maintaining a healthy smile is essential for your overall health and confidence. Regular brushing, flossing, and dental visits are key to preventing cavities and gum disease. Learn more about how to keep your smile bright and healthy.',
    category: 'Oral Health',
    author: 'Dr. Sarah Mitchell',
    date: '2024-03-01',
    readTime: '4 min read',
    image: null,
    tags: ['oral health', 'hygiene', 'prevention']
  },
  {
    id: 2,
    title: 'The Benefits of Invisalign',
    excerpt: 'Discover how Invisalign clear aligners can straighten your teeth discreetly and comfortably.',
    content: 'Invisalign has revolutionized orthodontic treatment with its clear, removable aligners. Learn about the benefits of Invisalign and how it can help you achieve the smile you\'ve always wanted without the hassle of traditional braces.',
    category: 'Orthodontics',
    author: 'Dr. James Wilson',
    date: '2024-02-20',
    readTime: '5 min read',
    image: null,
    tags: ['invisalign', 'orthodontics', 'clear aligners']
  },
  {
    id: 3,
    title: 'Making Dental Visits Fun for Kids',
    excerpt: 'Tips for parents to help children develop positive attitudes toward dental care.',
    content: 'Helping children feel comfortable at the dentist is important for their long-term oral health. Discover strategies for making dental visits fun and educational for kids.',
    category: 'Pediatric Dentistry',
    author: 'Dr. Emily Park',
    date: '2024-02-10',
    readTime: '4 min read',
    image: null,
    tags: ['children', 'dental', 'pediatric']
  }
];

export const faqs = [
  {
    id: 1,
    question: 'How often should I visit the dentist?',
    answer: 'We recommend visiting the dentist every 6 months for routine check-ups and professional cleanings to maintain optimal oral health.'
  },
  {
    id: 2,
    question: 'Do you accept dental insurance?',
    answer: 'Yes, we accept most major dental insurance plans. We recommend contacting our office to verify coverage before your appointment.'
  },
  {
    id: 3,
    question: 'What should I expect during my first visit?',
    answer: 'Your first visit includes a comprehensive examination, X-rays if needed, professional cleaning, and a discussion about your dental health goals.'
  },
  {
    id: 4,
    question: 'Is Invisalign right for me?',
    answer: 'Invisalign is suitable for most adults and teens who want straighter teeth. Schedule a consultation with Dr. Wilson to determine if Invisalign is right for you.'
  },
  {
    id: 5,
    question: 'How can I whiten my teeth?',
    answer: 'We offer professional teeth whitening treatments that are safe, effective, and provide immediate results. Contact us to learn about your options.'
  },
  {
    id: 6,
    question: 'What if I have a dental emergency?',
    answer: 'We offer same-day appointments for dental emergencies. Call our office immediately, and we\'ll prioritize your care.'
  },
  {
    id: 7,
    question: 'At what age should children first visit the dentist?',
    answer: 'We recommend children have their first dental visit by age 1 or within 6 months of their first tooth appearing.'
  },
  {
    id: 8,
    question: 'Do you offer payment plans?',
    answer: 'Yes, we offer flexible payment options to make dental care accessible. Contact our office for more information about our payment plans.'
  }
];

export const stats = {
  yearsOfExperience: 12,
  patientsServed: 3500,
  servicesOffered: 8,
  doctorsCount: 3,
  satisfactionRate: 98
};

export const contactInfo = {
  address: '123 Healthy Smile Dr, Suite 100, Dental City, DC 12345',
  phone: '(555) 789-0123',
  email: 'smile@dentalcare.com',
  workingHours: {
    monday_friday: '8:00 AM - 6:00 PM',
    saturday: '9:00 AM - 2:00 PM',
    sunday: 'Closed'
  },
  emergency: '(555) 789-0123 ext. 2',
  social: {
    facebook: 'https://facebook.com/dentalcare',
    twitter: 'https://twitter.com/dentalcare',
    instagram: 'https://instagram.com/dentalcare',
    linkedin: 'https://linkedin.com/company/dentalcare'
  }
};