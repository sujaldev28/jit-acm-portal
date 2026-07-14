export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Membership' | 'Events' | 'Benefits';
}

export const FAQ_DATA: FAQItem[] = [
  {
    id: "faq-1",
    question: "What is JIT ACM Student Chapter?",
    answer: "JIT ACM is the official Association for Computing Machinery student chapter at Jhulelal Institute of Technology, Nagpur. We aim to promote a thriving computing culture through hands-on technical workshops, national hackathons, competitive programming leagues, research guidance, and industry mentorship.",
    category: "General"
  },
  {
    id: "faq-2",
    question: "Who can join the JIT ACM Chapter?",
    answer: "Any enrolled student of Jhulelal Institute of Technology across all departments (CSE, AI & DS, IT, Mechanical, Electrical, ETC) who is passionate about computing, technology, coding, research, or design can become a member.",
    category: "Membership"
  },
  {
    id: "faq-3",
    question: "What are the benefits of becoming an ACM Member?",
    answer: "ACM members get exclusive access to international computing research databases (ACM Digital Library), discount coupons for global certifications, priority entry to JIT ACM bootcamps, direct mentorship from seniors placed in Fortune 500 tech firms, and leadership eligibility for core chapter positions.",
    category: "Benefits"
  },
  {
    id: "faq-4",
    question: "How do I register for upcoming ACM events & hackathons?",
    answer: "You can register directly through our website under the 'Events' section or via the 'Join ACM' portal. Instant confirmation with QR ticket barcodes will be emailed to registered participants.",
    category: "Events"
  },
  {
    id: "faq-5",
    question: "Is prior coding experience mandatory to join?",
    answer: "Not at all! We welcome beginners, tech enthusiasts, and experienced developers alike. We host introductory bootcamps for web development, Python, git, and competitive coding designed specifically for first- and second-year students.",
    category: "General"
  }
];
