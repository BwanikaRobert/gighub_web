import type { HowItWorksStep, Testimonial, FAQ } from '@/app/types';

export const FEATURE_DATA = [
  {
    iconName: "Search",
    title: "Smart Discovery",
    description: "Find verified service providers in your area with advanced search and category filters"
  },

  {
    iconName: "MessageCircle",
    title: "Real-Time Chat",
    description: "Connect instantly with service providers through our built-in messaging system"
  },
  {
    iconName: "Star",
    title: "Reviews & Ratings",
    description: "Make informed decisions with authentic reviews and ratings from real customers"
  }
];

export const HOW_IT_WORKS: HowItWorksStep[] = [
  {
    step: "01",
    title: "Search & Discover",
    description: "Browse categories or search for specific services in your location"
  },
  {
    step: "02",
    title: "Connect & Chat",
    description: "Message providers directly to discuss your needs and get quotes"
  },
  {
    step: "03",
    title: "Request a Service",
    description: "Confirm your order with the Service Provider"
  },
  {
    step: "04",
    title: "Review & Rate",
    description: "Share your experience to help others make informed choices"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah Nakato",
    role: "Homeowner",
    content: "GigHub made finding a reliable plumber so easy! I had someone at my door within hours. The payment system is seamless too.",
    rating: 5
  },
  {
    name: "John Ssemakula",
    role: "Electrician",
    content: "As a service provider, GigHub has transformed my business. I get consistent bookings and the payment processing is instant and secure.",
    rating: 5
  },
  {
    name: "Grace Akello",
    role: "Business Owner",
    content: "I've hired multiple professionals through GigHub for my office. The quality and reliability are consistently excellent.",
    rating: 5
  }
];

export const FAQS: FAQ[] = [
  {
    question: "How does GigHub verify service providers?",
    answer: "All service providers go through a verification process including ID verification, background checks, and skill validation before joining the platform."
  },
  {
    question: "Is my payment information secure?",
    answer: "Absolutely. We use Eversend's secure payment infrastructure with end-to-end encryption to protect all your financial information."
  },
  {
    question: "What if I'm not satisfied with a service?",
    answer: "We have a comprehensive dispute resolution system. You can report issues through the app, and our support team will work to resolve them fairly."
  },
  {
    question: "How do I become a service provider on GigHub?",
    answer: "Download the app, create a provider account, complete the verification process, and start receiving booking requests in your area."
  }
];

export const BENEFIT_DATA = [
  { iconName: "Shield", title: "Verified Professionals", desc: "All service providers are background-checked and skill-verified" },
   { iconName: "Clock", title: "Fast Response", desc: "Get connected with available providers in minutes, not days" },
  { iconName: "Award", title: "Quality Guarantee", desc: "Read real reviews and ratings from verified customers" }
];

export const PROVIDER_BENEFITS = [
  "Reach thousands of potential customers",
  "Manage bookings and schedules easily",
  "Get paid instantly after job completion",
 
];
