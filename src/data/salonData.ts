export interface ServiceItem {
  id: string;
  name: string;
  category: 'bridal' | 'hair' | 'beauty' | 'academy';
  tagline: string;
  description: string;
  benefits: string[];
  idealFor: string;
  duration?: string;
  popular?: boolean;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  comment: string;
  rating: number;
  serviceCategory: string;
  date: string;
  verified: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'bridal' | 'hair' | 'transformations' | 'academy' | 'salon';
  image: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'bridal' | 'salon' | 'academy' | 'booking';
}

export interface CourseItem {
  id: string;
  title: string;
  duration: string;
  modules: string[];
  highlights: string[];
  level: string;
  certification: string;
  image: string;
}

export const SALON_INFO = {
  name: "Girls Corner Beauty Salon & Makeover Studio",
  tagline: "Where Artistry, Elegance & Confidence Meet",
  taglineSecondary: "Palakkad's Premier Destination for Bridal Makeovers & Professional Beauty Education",
  phone: "9995022888",
  phoneFormatted: "+91 99950 22888",
  whatsapp: "9995022888",
  whatsappMessage: "Hello Girls Corner! I would like to inquire about booking a consultation for bridal makeover / salon services / academy courses.",
  address: "16/22 (3), 1st Floor, NS Tower, Opp. Pazhayakotta Masjid, Near Victoria College, Palakkad, Kerala",
  googleMapsUrl: "https://maps.google.com/?q=NS+Tower+Near+Victoria+College+Palakkad+Kerala",
  googleRating: 4.9,
  googleReviewCount: 485,
  hours: "Monday - Sunday: 9:30 AM - 7:30 PM",
  experienceYears: "12+",
  happyClientsCount: "5,000+",
  bridalTransformationsCount: "1,200+",
  academyGraduatesCount: "450+",
};

export interface Branch {
  id: string;
  name: string;
  address: string;
  googleMapsUrl?: string;
}

export const BRANCHES: Branch[] = [
  {
    id: "palakkad",
    name: "Girls Corner - Palakkad",
    address: "16/22 (3), 1st Floor, NS Tower, Opp. Pazhayakotta Masjid, Near Victoria College, Palakkad, Kerala",
    googleMapsUrl: "https://maps.google.com/?q=NS+Tower+Near+Victoria+College+Palakkad+Kerala",
  },
  {
    id: "coimbatore",
    name: "Girls Corner - Coimbatore",
    address: "Opp. Annapoorna, Aparna Bus Stop, Kuniyamuthur, Coimbatore, Tamil Nadu - 641008",
    googleMapsUrl: "https://maps.google.com/?q=Opposite+Annapoorna,+Aparna+Bus+Stop,+Kuniyamuthur,+Coimbatore,+Tamil+Nadu+641008",
  },
];

export const SERVICES: ServiceItem[] = [
  // Bridal Services
  {
    id: "bridal-makeover",
    name: "Signature Bridal Makeover",
    category: "bridal",
    tagline: "Radiant, camera-ready look tailored perfectly to your features & saree tone",
    description: "Our hallmark service engineered for brides who want flawless skin finish, smudge-proof long wear, and subtle luxury elegance without looking overdone.",
    benefits: ["Custom skin prep & tone matching", "16-hour sweat-proof HD Finish", "Includes hair styling & premium saree draping"],
    idealFor: "Brides seeking an authentic, regal, and photogenic wedding look",
    duration: "3 - 4 Hours",
    popular: true,
    image: "/BRIDEL4.PNG",
  },
  {
    id: "wedding-makeup",
    name: "HD Wedding & Muhurtham Makeup",
    category: "bridal",
    tagline: "High-definition precision for traditional ceremony radiance",
    description: "Designed specifically for bright stage lights and high-resolution photography. Sweat-proof, tear-proof, and comfortable all through your Muhurtham.",
    benefits: ["Camera-optimized light reflection", "Traditional eye artistry & bindi styling", "Long-wearing lip & complexion lock"],
    idealFor: "Traditional Kerala & South Indian weddings",
    duration: "2.5 Hours",
    popular: true,
    image: "/BRIDEL5.PNG",
  },
  {
    id: "reception-makeup",
    name: "Glamour Reception Makeup",
    category: "bridal",
    tagline: "Contemporary evening glam with luminous highlight & bold lip options",
    description: "Step into your evening reception with sophisticated modern glamour featuring glowing skin tone, metallic eye detail, and elegant hairstyle pairing.",
    benefits: ["Luminous dewy skin enhancement", "Dramatic or romantic eye makeup options", "Lehenga/gown drape assistance"],
    idealFor: "Evening wedding receptions & gala celebrations",
    duration: "2 Hours",
    image: "/BRIDEL16.PNG",
  },
  {
    id: "trial-makeup",
    name: "Trial Pre-Wedding Makeup",
    category: "bridal",
    tagline: "Eliminate wedding-day anxiety with a personalized trial look",
    description: "We test foundation shades, lipstick palette choices, and hairstyling options beforehand so you feel 100% relaxed and excited for the big day.",
    benefits: ["Skin sensitivity test", "Full outfit & jewelry consultation", "Side-by-side look testing"],
    idealFor: "Brides wanting peace of mind prior to booking wedding day makeup",
    duration: "1.5 Hours",
    image: "/BRIDEL26.PNG",
  },
  {
    id: "saree-draping",
    name: "Luxury Saree Draping & Styling",
    category: "bridal",
    tagline: "Crisp, neat pleating that stays firmly anchored all day long",
    description: "Expert draping for Kanchipuram silk, tissue sarees, designer pleated sets, and heavy bridal pattu. Guaranteed comfort and perfect posture fit.",
    benefits: ["Ironed crisp pleats & pin-less look feel", "Multiple traditional & modern draping styles", "Stays secure through heavy dance & movements"],
    idealFor: "Brides, bridesmaids, and event guests",
    duration: "30 Mins",
    image: "/BRIDEL32.PNG",
  },
  {
    id: "bridal-hairstyling",
    name: "Custom Bridal Hairstyling",
    category: "bridal",
    tagline: "Traditional jasmine-adorned braids, sleek buns, and romantic waves",
    description: "Sculpted hairstyles matched to your face shape, veil/dupatta placement, and hair texture using high quality heat protectants.",
    benefits: ["Hair extension volume blending", "Fresh flower (Gajra) & hair jewelry placement", "Humidity-resistant hold finish"],
    idealFor: "Brides seeking secure and photogenic wedding hair",
    duration: "1 Hour",
    image: "/BRIDEL22.PNG",
  },

  // Hair Services
  {
    id: "hair-treatments",
    name: "Keratin & Smoothening Hair Treatments",
    category: "hair",
    tagline: "Silky, frizz-free hair with deep protein nourishment",
    description: "Transform dry, damaged, or unmanageable hair into mirror-shine smooth locks. Long-lasting protection against Palakkad humidity.",
    benefits: ["Reduces frizz by up to 95%", "Restores hair elasticity & softness", "Results last up to 4-6 months"],
    idealFor: "Frizzy, dull, curly, or color-damaged hair",
    duration: "2.5 - 3.5 Hours",
    popular: true,
    image: "/keratin-hair-smoothening-palakkad.jpeg",
  },
  {
    id: "hair-styling-cuts",
    name: "Precision Haircuts & Blow-dry Styling",
    category: "hair",
    tagline: "Tailored haircut designs that accentuate your natural face shape",
    description: "From modern layered cuts and curtain bangs to sleek bobs and volumizing trims, done by senior hair stylists.",
    benefits: ["Personalized face shape assessment", "Scalp massage & wash included", "Styling advice for daily maintenance"],
    idealFor: "Women, working professionals, and students",
    duration: "45 Mins",
    image: "/haircut-styling-palakkad.jpeg",
  },
  {
    id: "hair-coloring",
    name: "Global Hair Coloring & Highlights",
    category: "hair",
    tagline: "Rich shades, subtle balayage, and trendy highlights",
    description: "Premium ammonia-free hair colors that deliver vibrant hue depth without compromising scalp health or hair strength.",
    benefits: ["Ammonia-free gentle formulations", "Custom ombre, balayage, or global grey coverage", "Color locking gloss treatment included"],
    idealFor: "Anyone wanting a fresh modern hair look",
    duration: "2 Hours",
    image: "/hair-coloring-palakkad.jpeg",
  },

  // Beauty & Party Services
  {
    id: "party-engagement-makeup",
    name: "Party & Engagement Makeover",
    category: "beauty",
    tagline: "Chic, glowy makeover for special celebrations and functions",
    description: "Feel effortless and radiant for family functions, engagement ceremonies, birthdays, and corporate galas.",
    benefits: ["Customized lightweight HD coverage", "Eye accentuation & lash enhancement", "Hairstyle matching included"],
    idealFor: "Engagement brides, relatives, and event attendees",
    duration: "1.5 Hours",
    popular: true,
    image: "/party-makeup-palakkad.jpeg",
  },
  {
    id: "nail-art-care",
    name: "Gel Extensions & Nail Art Studio",
    category: "beauty",
    tagline: "Trendy, durable nail enhancements with custom embellishments",
    description: "Express your personal style with long-lasting gel nail extensions, bridal glitter accents, french manicures, and chrome finishes.",
    benefits: ["Non-chipping gel gloss formula", "Custom hand-drawn nail art designs", "Cuticle therapy & hand massage"],
    idealFor: "Brides, students, and fashion lovers",
    duration: "1 Hour",
    image: "/nail-art-palakkad.jpeg",
  },

  // Beauty Academy
  {
    id: "pro-beautician-course",
    name: "Diploma in Professional Beautician Course",
    category: "academy",
    tagline: "Comprehensive foundation to launch your career as a certified beautician",
    description: "Learn skin analysis, facial therapies, waxing techniques, hair styling, threading, and client management through 100% practical hands-on training.",
    benefits: ["Hands-on live client practice", "Job placement & salon startup guidance"],
    idealFor: "Beginners, career seekers, and aspiring beauty entrepreneurs",
    duration: "3 Months (Flexible batches)",
    popular: true,
    image: "/beautician-diploma-course-palakkad.jpeg",
  },
  {
    id: "master-bridal-makeup-course",
    name: "Masterclass in Bridal & HD Makeup",
    category: "academy",
    tagline: "Become a high-earning certified professional bridal makeup artist",
    description: "Master skin undertones, HD airbrush techniques, contouring art, traditional South Indian bridal looks, saree draping, and portfolio building.",
    benefits: ["Includes professional vanity kit advice", "Portfolio photoshoot for your work", "Social media & business branding guidance"],
    idealFor: "Makeup artists seeking advanced bridal specialization",
    duration: "1 Month (Intensive)",
    popular: true,
    image: "/hd-makeup-course-palakkad.jpeg",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Anjali Krishnan",
    role: "Bride",
    location: "Palakkad",
    comment: "I was extremely anxious about my wedding makeup looking heavy or fake. Girls Corner transformed me into the absolute best version of myself! My saree draping stayed intact for 10 hours and my skin looked naturally glowing in all high-res photos.",
    rating: 5,
    serviceCategory: "Bridal Makeover",
    date: "2 weeks ago",
    verified: true,
  },
  {
    id: "t2",
    name: "Pooja Varma",
    role: "Academy Alumna",
    location: "Palakkad",
    comment: "Joining the Master Bridal Makeup course at Girls Corner Beauty Academy was the best decision of my career! The hands-on training gave me the confidence to open my own studio. The mentorship is unbeatable.",
    rating: 5,
    serviceCategory: "Beauty Academy",
    date: "1 month ago",
    verified: true,
  },
  {
    id: "t3",
    name: "Dr. Lakshmi Nair",
    role: "Working Professional",
    location: "Palakkad",
    comment: "The hair keratin treatment here is outstanding! The staff pays immense attention to detail and hygiene. My hair feels so soft and manageable even in the Palakkad heat. Highly recommended!",
    rating: 5,
    serviceCategory: "Hair Treatment",
    date: "3 weeks ago",
    verified: true,
  },
  {
    id: "t4",
    name: "Sneha & Remya",
    role: "Sister of the Bride",
    location: "Near Victoria College",
    comment: "Got party makeup and hair styling done for my sister's wedding reception. The eye makeup was so classy and received endless compliments. The team was so welcoming and punctual!",
    rating: 5,
    serviceCategory: "Party Makeup",
    date: "1 month ago",
    verified: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Kerala Muhurtham Bridal Radiance",
    category: "bridal",
    image: "/kerala-muhurtham-bridal-radiance-palakkad.jpeg",
    description: "Classic gold Kanchipuram bridal makeover with jasmine hair braid and HD skin finish.",
  },
  {
    id: "g2",
    title: "Contemporary Reception Glam",
    category: "bridal",
    image: "/bridal-makeup-palakkad.jpeg",
    description: "Soft romantic eyeshadow with dewy highlight tone for evening lehenga look.",
  },
  {
    id: "g11",
    title: "Bridal Look 6",
    category: "bridal",
    image: "/BRIDEL6.PNG",
    description: "Elegant bridal styling with a timeless, radiant finish.",
  },
  {
    id: "g12",
    title: "Bridal Look 7",
    category: "bridal",
    image: "/BRIDEL7.PNG",
    description: "Soft glam bridal look designed for classic wedding photography.",
  },
  {
    id: "g13",
    title: "Bridal Look 8",
    category: "bridal",
    image: "/BRIDEL8.PNG",
    description: "Graceful detailing and polished finishing for a regal bridal look.",
  },
  {
    id: "g14",
    title: "Bridal Look 9",
    category: "bridal",
    image: "/BRIDEL9.PNG",
    description: "Rich bridal elegance with subtle glow and refined styling.",
  },
  {
    id: "g15",
    title: "Bridal Look 10",
    category: "bridal",
    image: "/BRIDEL10.PNG",
    description: "A modern bridal finish tailored to the bride’s natural beauty.",
  },
  {
    id: "g16",
    title: "Bridal Look 11",
    category: "bridal",
    image: "/BRIDEL11.PNG",
    description: "Bright, soft, and timeless bridal glamour for special occasions.",
  },
  {
    id: "g17",
    title: "Bridal Look 12",
    category: "bridal",
    image: "/BRIDEL12.PNG",
    description: "A luxurious bridal transformation with beautiful detailing.",
  },
  {
    id: "g18",
    title: "Bridal Look 13",
    category: "bridal",
    image: "/BRIDEL13.PNG",
    description: "Sophisticated bridal styling with a polished, elegant finish.",
  },
  {
    id: "g20",
    title: "Bridal Look 15",
    category: "bridal",
    image: "/BRIDEL15.PNG",
    description: "Radiant wedding styling with refined glamour and soft tones.",
  },
  {
    id: "g21",
    title: "Bridal Look 16",
    category: "bridal",
    image: "/BRIDEL16.PNG",
    description: "Classic bridal charm with elegant texture and finishing detail.",
  },
  {
    id: "g22",
    title: "Bridal Look 17",
    category: "bridal",
    image: "/BRIDEL17.PNG",
    description: "Refined bridal presentation with a balanced, graceful look.",
  },
  {
    id: "g24",
    title: "Bridal Look 19",
    category: "bridal",
    image: "/BRIDEL19.PNG",
    description: "Soft bridal glamour with a luxurious, polished aura.",
  },
  {
    id: "g25",
    title: "Bridal Look 20",
    category: "bridal",
    image: "/BRIDEL20.PNG",
    description: "A timeless bridal finish with premium styling and detail.",
  },
  {
    id: "g26",
    title: "Bridal Look 21",
    category: "bridal",
    image: "/BRIDEL21.PNG",
    description: "Elegant bridal artistry designed to complement every feature.",
  },
  {
    id: "g27",
    title: "Bridal Look 22",
    category: "bridal",
    image: "/BRIDEL22.PNG",
    description: "Beautiful bridal styling with rich texture and a radiant finish.",
  },
  {
    id: "g28",
    title: "Bridal Look 24",
    category: "bridal",
    image: "/BRIDEL24.PNG",
    description: "A graceful bridal look with polished styling and refined detail.",
  },
  {
    id: "g31",
    title: "Bridal Look 27",
    category: "bridal",
    image: "/BRIDEL27.PNG",
    description: "Modern bridal beauty crafted with elegance and precision.",
  },
  {
    id: "g32",
    title: "Bridal Look 29",
    category: "bridal",
    image: "/BRIDEL29.PNG",
    description: "Beautiful wedding styling for a sophisticated and graceful appearance.",
  },
  {
    id: "g33",
    title: "Bridal Look 30",
    category: "bridal",
    image: "/BRIDEL30.PNG",
    description: "A luxurious bridal look designed to shine on the big day.",
  },
  {
    id: "g34",
    title: "Bridal Look 32",
    category: "bridal",
    image: "/BRIDEL32.PNG",
    description: "A regal bridal finish with attention to every elegant detail.",
  },
  {
    id: "g3",
    title: "Silky Smooth Keratin Transformation",
    category: "transformations",
    image: "/keratin-hair-smoothening-palakkad.jpeg",
    description: "High-shine hair treatment result eliminating deep frizzy texture.",
  },
  {
    id: "g4",
    title: "Academy Hands-On Makeup Workshop",
    category: "academy",
    image: "/academy-workshop-palakkad.jpeg",
    description: "Student beauty aspirants practicing precision contouring under senior guidance.",
  },
  {
    id: "g5",
    title: "Elegant Saree Draping & Jewelry Setting",
    category: "transformations",
    image: "/saree-draping-jewelry-palakkad.jpeg",
    description: "Precision pleating and waist-band anchoring for effortless bridal posture.",
  },
  {
    id: "g6",
    title: "Designer Bridal Gel Nail Extensions",
    category: "salon",
    image: "/nail-art-palakkad.jpeg",
    description: "Soft pink chrome gel extensions adorned with subtle gold foil accents.",
  },
  {
    id: "g7",
    title: "Bridal Hairstyle & Finishing",
    category: "hair",
    image: "/bridal-hairstyle-palakkad.jpeg",
    description: "Voluminous bridal hair sculpting with soft curls and elegant flower setting.",
  },
  {
    id: "g8",
    title: "Precision Haircut & Styling",
    category: "hair",
    image: "/haircut-styling-palakkad.jpeg",
    description: "Sharp precision cuts and salon blow-dry styling for a fresh everyday look.",
  },
  {
    id: "g9",
    title: "Global Hair Coloring & Highlights",
    category: "hair",
    image: "/hair-coloring-palakkad.jpeg",
    description: "Rich global shades and subtle balayage highlights for dimensional shine.",
  },
  {
    id: "g10",
    title: "Keratin Smoothening Treatment",
    category: "hair",
    image: "/keratin-hair-smoothening-palakkad.jpeg",
    description: "Frizz-free mirror-shine smoothing treatment for long-lasting manageable hair.",
  },
  {
    id: "g11",
    title: "Bridal Look 6",
    category: "bridal",
    image: "/BRIDEL6.PNG",
    description: "Elegant bridal styling with a timeless, radiant finish.",
  },
  {
    id: "g12",
    title: "Bridal Look 7",
    category: "bridal",
    image: "/BRIDEL7.PNG",
    description: "Soft glam bridal look designed for classic wedding photography.",
  },
  {
    id: "g13",
    title: "Bridal Look 8",
    category: "bridal",
    image: "/BRIDEL8.PNG",
    description: "Graceful detailing and polished finishing for a regal bridal look.",
  },
  {
    id: "g14",
    title: "Bridal Look 9",
    category: "bridal",
    image: "/BRIDEL9.PNG",
    description: "Rich bridal elegance with subtle glow and refined styling.",
  },
  {
    id: "g15",
    title: "Bridal Look 10",
    category: "bridal",
    image: "/BRIDEL10.PNG",
    description: "A modern bridal finish tailored to the bride’s natural beauty.",
  },
  {
    id: "g16",
    title: "Bridal Look 11",
    category: "bridal",
    image: "/BRIDEL11.PNG",
    description: "Bright, soft, and timeless bridal glamour for special occasions.",
  },
  {
    id: "g17",
    title: "Bridal Look 12",
    category: "bridal",
    image: "/BRIDEL12.PNG",
    description: "A luxurious bridal transformation with beautiful detailing.",
  },
  {
    id: "g18",
    title: "Bridal Look 13",
    category: "bridal",
    image: "/BRIDEL13.PNG",
    description: "Sophisticated bridal styling with a polished, elegant finish.",
  },
  {
    id: "g20",
    title: "Bridal Look 15",
    category: "bridal",
    image: "/BRIDEL15.PNG",
    description: "Radiant wedding styling with refined glamour and soft tones.",
  },
  {
    id: "g21",
    title: "Bridal Look 16",
    category: "bridal",
    image: "/BRIDEL16.PNG",
    description: "Classic bridal charm with elegant texture and finishing detail.",
  },
  {
    id: "g22",
    title: "Bridal Look 17",
    category: "bridal",
    image: "/BRIDEL17.PNG",
    description: "Refined bridal presentation with a balanced, graceful look.",
  },
  {
    id: "g24",
    title: "Bridal Look 19",
    category: "bridal",
    image: "/BRIDEL19.PNG",
    description: "Soft bridal glamour with a luxurious, polished aura.",
  },
  {
    id: "g25",
    title: "Bridal Look 20",
    category: "bridal",
    image: "/BRIDEL20.PNG",
    description: "A timeless bridal finish with premium styling and detail.",
  },
  {
    id: "g26",
    title: "Bridal Look 21",
    category: "bridal",
    image: "/BRIDEL21.PNG",
    description: "Elegant bridal artistry designed to complement every feature.",
  },
  {
    id: "g27",
    title: "Bridal Look 22",
    category: "bridal",
    image: "/BRIDEL22.PNG",
    description: "Beautiful bridal styling with rich texture and a radiant finish.",
  },
  {
    id: "g28",
    title: "Bridal Look 24",
    category: "bridal",
    image: "/BRIDEL24.PNG",
    description: "A graceful bridal look with polished styling and refined detail.",
  },
  {
    id: "g31",
    title: "Bridal Look 27",
    category: "bridal",
    image: "/BRIDEL27.PNG",
    description: "Modern bridal beauty crafted with elegance and precision.",
  },
  {
    id: "g32",
    title: "Bridal Look 29",
    category: "bridal",
    image: "/BRIDEL29.PNG",
    description: "Beautiful wedding styling for a sophisticated and graceful appearance.",
  },
  {
    id: "g33",
    title: "Bridal Look 30",
    category: "bridal",
    image: "/BRIDEL30.PNG",
    description: "A luxurious bridal look designed to shine on the big day.",
  },
  {
    id: "g34",
    title: "Bridal Look 32",
    category: "bridal",
    image: "/BRIDEL32.PNG",
    description: "A regal bridal finish with attention to every elegant detail.",
  },
];

export const COURSES: CourseItem[] = [
  {
    id: "beautician-diploma",
    title: "Diploma in Professional Beautician Course",
    duration: "3 Months",
    level: "Beginner to Intermediate",
    certification: "Certified Beautician Diploma",
    image: "/beautician-diploma-course-palakkad.jpeg",
    modules: [
      "Skin Science & Skin Type Analysis",
      "Organic & Medical Facial Therapies",
      "Hygienic Waxing, Threading & Bleaching",
      "Hair Care, Spas & Basic Haircuts",
      "Bridal & Party Hair Styling Basics",
      "Client Service Ethics & Studio Management",
    ],
    highlights: [
      "100% Practical Training on Live Models",
      "Complete Product Knowledge Guidance",
      "Flexible Morning & Afternoon Batches",
      "Job Placement Assistance in Top Salons",
    ],
  },
  {
    id: "bridal-makeup-masterclass",
    title: "Masterclass in Bridal & HD Makeup Artistry",
    duration: "1 Month",
    level: "Advanced Professional",
    certification: "Master Bridal Makeup Specialist",
    image: "/hd-makeup-course-palakkad.jpeg",
    modules: [
      "Color Theory, Undertone Matching & Concealing",
      "HD Airbrush & Sweat-proof Waterproofing Secrets",
      "Traditional South Indian, Christian & Reception Looks",
      "Advanced Eye Artistry: Cut-crease, Smoky & Glitter",
      "Saree Draping Perfection & Gajra Hairstyling",
      "Social Media Branding, Portfolio Shoots & Pricing",
    ],
    highlights: [
      "Professional Model Portfolio Shoot Provided",
      "Hands-on Practice with High-End Cosmetics",
      "Direct Mentorship from Senior Bridal Artist",
      "Business Kit & Booking Strategy Guidance",
    ],
  },
  {
    id: "nail-art-course",
    title: "Certified Gel Nail Art & Extensions Course",
    duration: "2 Weeks",
    level: "All Skill Levels",
    certification: "Nail Art Technician Certificate",
    image: "/nail-art-palakkad.jpeg",
    modules: [
      "Nail Anatomy, Preparation & Sanitation",
      "Acrylic & Gel Extension Application",
      "French Manicure, Ombre & Chrome Techniques",
      "3D Rhinestones, Foil & Bridal Embellishments",
      "Safe Removal & Maintenance Care",
    ],
    highlights: [
      "Starter Kit Guidance Included",
      "Intensive Hands-on Practice",
      "Fast-track Career Skill",
    ],
  },
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    category: "bridal",
    question: "How far in advance should I book my bridal makeover package?",
    answer: "We strongly recommend booking your bridal dates 2 to 6 months in advance, especially during the peak wedding season in Kerala. This guarantees our senior bridal artist's availability and allows time for a relaxed pre-wedding consultation and trial session.",
  },
  {
    id: "faq-2",
    category: "bridal",
    question: "Will my bridal makeup look unnatural or cakey in real life?",
    answer: "Not at all! Our philosophy centers on enhancing your natural beauty. We customize skin prep based on your skin type and layer ultra-fine HD formulations so your makeup feels lightweight, looks luminous in person, and appears flawless under professional camera lighting.",
  },
  {
    id: "faq-3",
    category: "bridal",
    question: "Is trial makeup available before committing to the wedding day look?",
    answer: "Yes! We offer pre-wedding trial sessions where we test foundation shades, lip colors, and hairstyle ideas matching your wedding outfit. This gives you 100% confidence and peace of mind for your special day.",
  },
  {
    id: "faq-4",
    category: "bridal",
    question: "Do you offer venue/on-location bridal services across Palakkad?",
    answer: "Yes, our expert bridal team travels to wedding venues, auditoriums, and residences across Palakkad and nearby districts for wedding day styling upon request.",
  },
  {
    id: "faq-5",
    category: "salon",
    question: "How long do hair keratin and smoothening treatments last?",
    answer: "Our premium keratin and hair smoothening treatments generally last between 4 to 6 months, depending on your hair type and post-treatment home care routine.",
  },
  {
    id: "faq-6",
    category: "academy",
    question: "Are your beauty academy courses suitable for absolute beginners?",
    answer: "Yes! Our Diploma in Professional Beautician Course is designed from scratch. We start with fundamental skin and hair theory before moving into step-by-step practical training on live models.",
  },
  {
    id: "faq-7",
    category: "academy",
    question: "Do you provide certification upon course completion?",
    answer: "Yes, every student who completes our course requirements receives an official Girls Corner Beauty Academy Certification, empowering you to work in luxury salons or start your own beauty business.",
  },
  {
    id: "faq-8",
    category: "booking",
    question: "How can I book an appointment or inquire about packages?",
    answer: "You can book directly via WhatsApp at 9995022888, call us at 9995022888, or use the interactive booking form on our website.",
  },
];
