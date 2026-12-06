/**
 * Centralized portfolio data configuration.
 * Update your personal details, project links, profile photo, resume path,
 * competitive programming URLs, and Formspree endpoint here.
 */

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Richard Ruban Kumar R',
    shortName: 'Richard Ruban',
    monogram: 'RR',
    roles: [
      'Full-Stack Developer',
      'Blockchain Developer',
      'AI Developer',
      'UI Designer',
    ],
    tagline:
      'Engineering practical full-stack platforms, decentralized systems, and intelligent AI workflows.',
    bio: "I'm Richard Ruban Kumar R, a Computer Science and Engineering student at Chennai Institute of Technology with a strong interest in full-stack development, blockchain technology, and artificial intelligence. I enjoy building innovative, practical applications, integrating modern technologies, and solving real-world problems through software engineering. I am continuously strengthening my development and problem-solving skills through projects, internships, and competitive programming.",
    location: 'Chennai, India',
    institution: 'Chennai Institute of Technology',
    degreeSummary: 'B.E. Computer Science & Engineering (2024–2028)',
    /**
     * Profile headshot served from `public/profile.jpg`.
     * Clear `avatarUrl` to fall back to the styled monogram card.
     */
    avatarUrl: '/profile.jpg',
    avatarAlt: 'Portrait of Richard Ruban Kumar R',
    /**
     * Resume PDF served from `public/resume.pdf`.
     */
    resumeUrl: '/resume.pdf',
    email: 'richardparker1328@gmail.com',
    linkedin: 'https://www.linkedin.com/in/richard-parker-62191b385',
    github: 'https://github.com/RICHARD1328',
  },

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#timeline' },
    { label: 'Coding', href: '#coding' },
    { label: 'Achievements', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ],

  aboutStats: [
    {
      label: 'Academic CGPA',
      value: '7.2',
      detail: 'B.E. CSE • 2024–2028',
      accent: 'cyan',
    },
    {
      label: 'LeetCode Max Rating',
      value: '1575',
      detail: 'Handle: Richard Parker',
      accent: 'teal',
    },
    {
      label: 'Problems Solved',
      value: '665+',
      detail: '300+ LeetCode • 365 CodeChef',
      accent: 'cyan',
    },
    {
      label: 'Axis Hackathon, Kanpur',
      value: 'Runner-Up',
      detail: 'Among 150+ teams • Dec 2025',
      accent: 'teal',
    },
  ],

  skillGroups: [
    {
      category: 'Languages',
      description: 'Core programming languages for systems, scripting, and problem solving.',
      items: ['Python', 'Java', 'JavaScript'],
    },
    {
      category: 'Frontend / Backend',
      description: 'Modern web interfaces, server runtimes, APIs, and persistence layers.',
      items: ['React.js', 'Node.js', 'Flask', 'MongoDB', 'REST APIs'],
    },
    {
      category: 'Blockchain & AI',
      description: 'Decentralized ledger workflows, LLM orchestration, and retrieval pipelines.',
      items: ['Blockchain', 'Gemini API', 'Retrieval-Augmented Generation (RAG)'],
    },
    {
      category: 'Concepts',
      description: 'Foundational engineering patterns across security, design, and architecture.',
      items: [
        'Authentication Systems',
        'System Architecture',
        'Data Integration',
        'UI Design',
      ],
    },
  ],

  projects: [
    {
      id: 'p2p-solar-trading',
      title: 'Blockchain-based P2P Solar Energy Trading Platform',
      category: 'Blockchain & Full-Stack',
      featured: true,
      description:
        'Designed and developed a decentralized peer-to-peer solar energy trading platform that enables secure and transparent energy transactions between producers and consumers, with smart energy metering integration.',
      tech: ['Blockchain', 'Smart Energy Metering', 'Full-Stack Development'],
      /**
       * PLACEHOLDER: Add your repository and live deployment URLs when ready.
       * Empty strings automatically render disabled buttons with a "Coming soon" tooltip.
       */
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'ai-communication-system',
      title: 'AI Communication Development System',
      category: 'Generative AI & Real-Time Web',
      featured: false,
      description:
        'Developed an AI-powered communication platform integrating Large Language Models for real-time chat, multilingual translation, voice interaction, WebRTC-based video communication, AI-generated avatars, text-to-speech and lip-synced virtual assistants.',
      tech: [
        'LLM',
        'Gemini API',
        'RAG',
        'WebRTC',
        'AI Avatars',
        'Text-to-Speech',
      ],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'chemical-data-integration',
      title: 'Data Integration System for Chemical & Petrochemical Industry',
      category: 'Enterprise Data & APIs',
      featured: false,
      description:
        'Developed a system to unify fragmented industrial data from legacy ERPs, PDFs and manual logs into standardized formats, enabling seamless information sharing between industry producers and government regulators.',
      tech: ['Data Integration', 'REST APIs', 'Industrial Data Management'],
      githubUrl: '',
      liveUrl: '',
    },
  ],

  timeline: [
    {
      id: 'kalanjiyam-intern',
      type: 'experience',
      role: 'Junior Application Developer',
      organization: 'Kalanjiyam Technical Solutions Pvt Ltd',
      period: '1 month',
      badge: 'Internship',
      description:
        'Contributed to the development of a blockchain-based P2P solar energy trading platform, including UI design, full-stack development, requirement gathering, functional architecture and implementation of system modules.',
      highlights: ['UI Design', 'Full-Stack Development', 'Functional Architecture'],
    },
    {
      id: 'chawla-intern',
      type: 'experience',
      role: 'HR and Product Management Intern',
      organization: 'Chawla Export, Salem',
      period: '1 month',
      badge: 'Internship',
      description:
        'Gained practical exposure to recruitment, onboarding, employee engagement, performance management, product lifecycle processes, market research and user analysis.',
      highlights: ['Product Lifecycle', 'Market Research', 'User Analysis'],
    },
    {
      id: 'cit-education',
      type: 'education',
      role: 'B.E. Computer Science and Engineering',
      organization: 'Chennai Institute of Technology',
      period: '2024 – 2028',
      badge: 'CGPA: 7.2',
      description:
        'Pursuing undergraduate studies in Computer Science and Engineering while building practical software projects in full-stack engineering, blockchain, and AI, alongside active competitive programming.',
      highlights: ['Computer Science & Engineering', 'CGPA: 7.2'],
    },
  ],

  codingProfiles: [
    {
      id: 'leetcode',
      platform: 'LeetCode',
      username: 'Richard Parker',
      maxRating: '1575',
      solved: '300+',
      badge: 'Consistent Solver',
      summary: 'Data structures, algorithms, dynamic programming, and contest practice.',
      /**
       * PLACEHOLDER: Add your full LeetCode profile URL, e.g. 'https://leetcode.com/u/your-id/'
       */
      profileUrl: '',
    },
    {
      id: 'codechef',
      platform: 'CodeChef',
      username: 'Richard Ruban',
      maxRating: '1105',
      solved: '365',
      badge: '1 Star',
      summary: 'Competitive problem solving across algorithmic rated contests.',
      /**
       * PLACEHOLDER: Add your full CodeChef profile URL, e.g. 'https://www.codechef.com/users/your-id'
       */
      profileUrl: '',
    },
  ],

  achievements: [
    {
      id: 'axis-hackathon',
      title: 'Runner-Up — Axis Hackathon, Kanpur',
      date: 'December 2025',
      highlight: 'Top 2 / 150+ Teams',
      description:
        'Secured Runner-Up position among 150+ competing teams at Axis Hackathon in Kanpur, delivering a working technical prototype under tight time constraints.',
    },
    {
      id: 'tln-cybersecurity',
      title: '1st Place Winner — TLN Cybersecurity Challenge 2026',
      date: '2026',
      highlight: '1st Place',
      description:
        'Won 1st place in the TLN Cybersecurity Challenge 2026, demonstrating practical security reasoning and technical problem-solving.',
    },
  ],

  certifications: [
    {
      id: 'aws-cp',
      issuer: 'AWS',
      title: 'Cloud Practitioner Foundation',
      tag: 'Cloud Computing',
    },
    {
      id: 'nptel-iot-python',
      issuer: 'NPTEL',
      title: 'Introduction to IoT and Programming in Python',
      tag: 'IoT & Python',
    },
    {
      id: 'eduskills-genai',
      issuer: 'EduSkills',
      title: 'Generative AI',
      tag: 'Artificial Intelligence',
    },
    {
      id: 'cisco-cyber',
      issuer: 'Cisco',
      title: 'Python and Cybersecurity',
      tag: 'Security & Python',
    },
  ],

  volunteering: {
    role: 'NCC Cadet',
    organization: 'National Cadet Corps (NCC)',
    period: '2024 – 2028',
    description:
      'Participating in leadership training, discipline-oriented activities and community service programs.',
    pillars: ['Leadership Training', 'Discipline & Teamwork', 'Community Service'],
  },

  contact: {
    heading: "Let's Build Something Meaningful",
    description:
      'Open to software engineering internships, full-stack or AI/blockchain collaborations, and challenging technical problems.',
    /**
     * PLACEHOLDER: Replace 'YOUR_FORM_ID' with your Formspree form ID (e.g. 'https://formspree.io/f/abcdwxyz').
     * While left as placeholder, submitting the form opens a pre-filled mailto: draft so it still works without a backend.
     */
    formspreeEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',
  },
}
