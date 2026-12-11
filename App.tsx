import Cinema from './Cinema';
import Robot from './Robot';
import Stage from './Stage';
import Connect from './Connect';
import Ask from './Ask';
import Moments from './Moments';
import Descent from './Descent';
import RubikIntro from './RubikIntro';
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Sparkles, Compass, Briefcase, Users, Building2, Award, ArrowRight, ArrowUpRight,
  Menu, X, Volume2, VolumeX, Search, Filter, Bookmark, CheckCircle2, Play, Pause,
  RotateCcw, Mic, MicOff, Send, ChevronRight, ChevronDown, Star, Globe, Layers,
  Zap, Target, BookOpen, Rocket, MessageSquare, ShieldCheck, Info, SlidersHorizontal,
  Plus, Check, ExternalLink, Terminal, Cpu, HeartHandshake, GraduationCap, Lightbulb,
  Command, Calendar, FileText, Share2, Sliders, Trophy, Code2, Sparkle
} from 'lucide-react';

/**
 * ============================================================================
 * INTERACTUP 2.0 — RE-INNOVATED MULTI-AUDIENCE DIGITAL ECOSYSTEM
 * Tagline: "A World of People. A Universe of Possibilities."
 *
 * Designed distinctly for 4 core audiences:
 *  1. Students & Young Professionals (3D Universe, Opportunity DNA, Speaker Arena, Growth Passport)
 *  2. Colleges & Educational Institutions (Campus Chapter & Semester Rollout Simulator)
 *  3. Companies, Brands & Corporate Partners (Brand & Talent Co-Creation Studio)
 *  4. Communities, Event Participants & Aspiring Entrepreneurs (Co-Founder Matchmaker + 60s Pitch Canvas)
 * ============================================================================
 */

// --- INJECT TYPOGRAPHY & GLOBAL POLISH STYLES ---
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');

    :root {
      --navy: #0B1020;
      --indigo: #172449;
      --cyan: #65D9FF;
      --lavender: #A78BFA;
      --emerald: #34D399;
      --amber: #FBBF24;
      --soft-white: #F5F7FC;
      --slate: #8995AA;
    }

    * {
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: #0B1020;
      color: #F5F7FC;
    }

    h1, h2, h3, h4, .font-display {
      font-family: 'Space Grotesk', sans-serif;
      letter-spacing: -0.025em;
    }

    .font-mono {
      font-family: 'JetBrains Mono', monospace;
    }

    /* Subtle film grain texture overlay */
    .noise-overlay {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 9998;
      opacity: 0.03;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
    }

    @keyframes floatSlow {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-10px) rotate(1deg); }
    }

    @keyframes orbitSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .animate-float {
      animation: floatSlow 6s ease-in-out infinite;
    }

    .animate-fade-up {
      animation: fadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    ::-webkit-scrollbar {
      width: 8px;
    }
    ::-webkit-scrollbar-track {
      background: #0B1020;
    }
    ::-webkit-scrollbar-thumb {
      background: #1E2D5A;
      border-radius: 9999px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #65D9FF;
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
      }
    }
  `}</style>
);

// --- MULTI-AUDIENCE GLOBAL LENS DEFINITIONS ---
const AUDIENCE_LENSES = {
  all: {
    id: 'all',
    pill: 'All Universe',
    badge: 'A World of People. A Universe of Possibilities.',
    accent: '#65D9FF',
    heroTitlePrefix: 'Your next connection could',
    heroTitleHighlight: 'change everything.',
    heroSubtitle:
      'An interconnected ecosystem uniting students, educational institutions, forward-thinking companies, and founders through real-world experiences.',
    primaryCta: { label: 'Explore the 3D Universe', route: 'explore' },
    secondaryCta: { label: 'Launch Interactive Labs', route: 'labs' },
    telemetry: [
      { label: 'Core Ecosystem Pillars', value: '06 Active Tracks' },
      { label: 'Audience Pathways', value: '04 Tailored Lenses' },
      { label: 'Interactive Labs', value: '04 Live Sandboxes' }
    ]
  },
  student: {
    id: 'student',
    pill: 'Students & Talent',
    badge: 'Student & Young Professional Lens',
    accent: '#65D9FF',
    heroTitlePrefix: 'Turn classroom potential into',
    heroTitleHighlight: 'proof of work.',
    heroSubtitle:
      'Discover your Opportunity DNA, sharpen your voice in the 30-Second Speaker Challenge, join Campus Chapters, and ship portfolio-grade projects.',
    primaryCta: { label: 'Take Opportunity DNA Quiz', route: 'labs', subTab: 'dna' },
    secondaryCta: { label: 'Browse Opportunities', route: 'opportunities' },
    telemetry: [
      { label: 'Flagship Track', value: 'Campus Chapters & Sprints' },
      { label: 'Skill Sandbox', value: '30s Speaker Challenge' },
      { label: 'Progress Tracker', value: 'Growth Passport XP' }
    ]
  },
  institution: {
    id: 'institution',
    pill: 'Colleges & Campuses',
    badge: 'Academic Institution & Dean Lens',
    accent: '#34D399',
    heroTitlePrefix: 'Transform your campus into an',
    heroTitleHighlight: 'innovation engine.',
    heroSubtitle:
      'Launch structured student-led Campus Chapters, host practitioner-led Skill Sprints, and bridge your curriculum with industry problem statements.',
    primaryCta: { label: 'Simulate Campus Rollout', route: 'labs', subTab: 'campus-sim' },
    secondaryCta: { label: 'Institutional Partnerships', route: 'partnerships' },
    telemetry: [
      { label: 'Governance Model', value: 'Student-Led + Faculty Mentored' },
      { label: 'Planning Tool', value: 'Semester Rollout Simulator' },
      { label: 'Outcome Focus', value: 'Employability & Leadership' }
    ]
  },
  company: {
    id: 'company',
    pill: 'Companies & Brands',
    badge: 'Corporate Partner & Brand Lens',
    accent: '#A78BFA',
    heroTitlePrefix: 'Discover high-agency talent through',
    heroTitleHighlight: 'real challenges.',
    heroSubtitle:
      'Co-create Corporate Innovation Challenges, sponsor youth hackathons, and evaluate emerging builders through tangible output rather than resumes alone.',
    primaryCta: { label: 'Open Co-Creation Studio', route: 'labs', subTab: 'brand-studio' },
    secondaryCta: { label: 'Submit Partner Brief', route: 'partnerships' },
    telemetry: [
      { label: 'Engagement Format', value: 'Case Sprints & Hackathons' },
      { label: 'Talent Signal', value: 'Verified Proof-of-Skill' },
      { label: 'Configurator', value: 'Brand Co-Creation Studio' }
    ]
  },
  creator: {
    id: 'creator',
    pill: 'Founders & Communities',
    badge: 'Entrepreneur, Creator & Community Lens',
    accent: '#FBBF24',
    heroTitlePrefix: 'Find your co-builders and',
    heroTitleHighlight: 'ship zero-to-one.',
    heroSubtitle:
      'Recruit technical, design, and growth teammates in the Startup Lab, craft a crisp 60-second pitch card, and join peer accountability circles.',
    primaryCta: { label: 'Open Startup Matchmaker', route: 'community' },
    secondaryCta: { label: 'Build 60s Pitch Card', route: 'community' },
    telemetry: [
      { label: 'Builder Studio', value: 'Startup & Project Lab' },
      { label: 'Pitch Sandbox', value: '60s Startup Pitch Canvas' },
      { label: 'Peer Network', value: 'Accountability Circles' }
    ]
  }
};

// --- VERIFIED & STRUCTURED PLATFORM DATA ---
// Note: Core initiatives reflect InteractUp's real-world youth, campus, skill, and ecosystem pillars.
// Demonstration listings & sample community metrics are explicitly tagged.

const INITIATIVES = [
  {
    id: 'campus-chapters',
    slug: 'campus-chapters',
    title: 'Campus Chapters',
    category: 'Community Ecosystem',
    audiences: ['student', 'institution'],
    tagline: 'Student-led innovation hubs bridging classrooms and industry.',
    color: '#65D9FF',
    coords: { x: 24, y: 32, z: 12 },
    connections: ['skill-sprints', 'speaker-arena', 'peer-mentorship'],
    status: 'Core Initiative',
    summary:
      'InteractUp Campus Chapters empower student leaders inside colleges and universities to host experiential workshops, founder fireside chats, peer study circles, and regional problem-solving sprints.',
    whoItsFor: [
      'Undergraduate & postgraduate students seeking leadership experience',
      'College placement cells, entrepreneurship cells & student clubs',
      'Faculty coordinators looking to connect curriculum with practical exposure'
    ],
    outcomes: [
      'Hands-on event & community operations experience',
      'Direct bridge to mentors, industry practitioners & peer chapters',
      'Structured semester roadmap for campus skill-building'
    ],
    format: 'Hybrid • Semester-Long Student Leadership Track'
  },
  {
    id: 'skill-sprints',
    slug: 'skill-sprints',
    title: 'Skill Sprints & Workshops',
    category: 'Experiential Learning',
    audiences: ['student', 'creator'],
    tagline: 'Intensive, practitioner-led cohorts focused on applied execution.',
    color: '#A78BFA',
    coords: { x: 52, y: 22, z: -10 },
    connections: ['campus-chapters', 'startup-lab', 'corporate-challenges'],
    status: 'Core Initiative',
    summary:
      'Short, high-focus practical sessions led by builders, designers, product thinkers, and domain specialists—replacing passive lectures with live artifact creation and real-time feedback.',
    whoItsFor: [
      'Early-career learners building portfolio-grade work',
      'Students transitioning from theory to industry workflows',
      'Aspiring product builders, communicators & technologists'
    ],
    outcomes: [
      'Tangible proof-of-work deliverables completed during sessions',
      'Structured peer review and mentor critique',
      'Cross-disciplinary collaboration habits'
    ],
    format: 'Live Online & Campus Pop-ups • 1 to 3 Weeks'
  },
  {
    id: 'speaker-arena',
    slug: 'speaker-arena',
    title: 'Speaker & Pitch Arena',
    category: 'Communication & Leadership',
    audiences: ['student', 'creator'],
    tagline: 'High-clarity storytelling, public speaking & idea articulation.',
    color: '#38BDF8',
    coords: { x: 76, y: 36, z: 15 },
    connections: ['campus-chapters', 'startup-lab', 'peer-mentorship'],
    status: 'Core Initiative',
    summary:
      'Great ideas fail when poorly communicated. The Speaker & Pitch Arena trains emerging voices to structure crisp narratives, pitch under time constraints, and lead rooms with confidence.',
    whoItsFor: [
      'Students preparing for interviews, debates & case competitions',
      'Early founders refining their 60-second & 3-minute pitches',
      'Anyone overcoming stage hesitation through structured reps'
    ],
    outcomes: [
      'Rapid mental framing under 30-second & 3-minute clocks',
      'Constructive audience & moderator feedback rubrics',
      'Confidence in high-stakes academic and professional settings'
    ],
    format: 'Interactive Live Mic Rooms & On-Campus Showcases'
  },
  {
    id: 'startup-lab',
    slug: 'startup-lab',
    title: 'Startup & Project Lab',
    category: 'Venture & Building',
    audiences: ['creator', 'student', 'company'],
    tagline: 'From zero-to-one student prototypes to real-world validation.',
    color: '#F472B6',
    coords: { x: 66, y: 68, z: -8 },
    connections: ['skill-sprints', 'speaker-arena', 'corporate-challenges'],
    status: 'Core Initiative',
    summary:
      'An open co-building studio where students and young creators form cross-functional squads (engineering, design, research, growth) to ship real software, social impact tools, and venture prototypes.',
    whoItsFor: [
      'Student builders seeking co-founders or technical/design teammates',
      'Early-stage creators testing an MVP with real users',
      'Mentors & operators advising zero-to-one teams'
    ],
    outcomes: [
      'Cross-campus team formation & milestone accountability',
      'User discovery and rapid prototyping playbooks',
      'Demo Day showcase readiness'
    ],
    format: 'Team-Based Co-Building • 4 to 8 Weeks'
  },
  {
    id: 'corporate-challenges',
    slug: 'corporate-challenges',
    title: 'Corporate Innovation Challenges',
    category: 'Industry Bridge',
    audiences: ['company', 'student', 'institution'],
    tagline: 'Real business problem statements solved by emerging talent.',
    color: '#34D399',
    coords: { x: 35, y: 72, z: 14 },
    connections: ['skill-sprints', 'startup-lab', 'peer-mentorship'],
    status: 'Core Initiative',
    summary:
      'Organizations partner with InteractUp to pose authentic product, growth, design, or engineering challenges to motivated student teams—discovering high-agency talent through real output rather than resumes alone.',
    whoItsFor: [
      'Companies & startups seeking fresh perspectives and top emerging talent',
      'High-agency student teams ready for industry-grade briefs',
      'Institutions seeking meaningful industry engagement'
    ],
    outcomes: [
      'Proof-of-skill evaluation for hiring & internships',
      'Diverse, bottom-up solution prototypes for partner brands',
      'Direct interaction between hiring managers and builders'
    ],
    format: 'Sponsored Case Sprints & Hackathons'
  },
  {
    id: 'peer-mentorship',
    slug: 'peer-mentorship',
    title: 'Peer Mentorship Circles',
    category: 'Network & Guidance',
    audiences: ['student', 'creator', 'institution'],
    tagline: 'Curated small-group circles where seniors, peers & practitioners connect.',
    color: '#FBBF24',
    coords: { x: 20, y: 54, z: -12 },
    connections: ['campus-chapters', 'speaker-arena', 'corporate-challenges'],
    status: 'Core Initiative',
    summary:
      'Navigation is easier when you are not walking alone. Small, curated accountability circles connect learners across stages—pairing curious newcomers with slightly-ahead peers and industry guides.',
    whoItsFor: [
      'First- and second-year students exploring career tracks',
      'Career pivoters seeking honest, noise-free guidance',
      'Experienced students & young professionals giving back'
    ],
    outcomes: [
      'Consistent bi-weekly accountability & goal tracking',
      'Warm introductions across disciplines and campuses',
      'Long-term professional friendships'
    ],
    format: 'Small Cohorts (6–8 Members) • Monthly Cycles'
  }
];

const OPPORTUNITIES = [
  {
    id: 'opp-1',
    slug: 'campus-chapter-lead-cohort',
    title: 'InteractUp Campus Chapter Lead — Founding Cohort',
    category: 'Leadership',
    initiativeSlug: 'campus-chapters',
    type: 'Core Program',
    audience: 'Students',
    format: 'Hybrid (On-Campus + Virtual)',
    deadline: 'Rolling Admissions',
    deadlineDays: 14,
    skills: ['Community Building', 'Public Speaking', 'Event Operations'],
    eligibility: 'Currently enrolled undergraduate or postgraduate students across any discipline.',
    description:
      'Represent InteractUp at your college or university. Build an active local circle of builders, host skill sprints, and connect your campus with a wider national student ecosystem.',
    highlights: [
      'Direct mentorship from the InteractUp core team',
      'Playbooks, speaker network access, and event frameworks',
      'National cross-campus leadership network'
    ]
  },
  {
    id: 'opp-2',
    slug: 'product-design-sprint-demo',
    title: 'Zero-to-One Product & UX Design Sprint',
    category: 'Workshops',
    initiativeSlug: 'skill-sprints',
    type: 'Demo Listing',
    audience: 'Students & Creators',
    format: 'Live Online',
    deadline: 'Closes in 9 days',
    deadlineDays: 9,
    skills: ['UI/UX Design', 'User Research', 'Prototyping'],
    eligibility: 'Open to beginners and intermediate designers with a keen eye for problem-solving.',
    description:
      '[Demonstration Opportunity] A two-weekend intensive studio where participants take a real civic or campus workflow problem from user interviews to an interactive prototype.',
    highlights: [
      'Live critique sessions with practicing product designers',
      'Ship a complete case study in 10 days',
      'Peer showcase & portfolio review'
    ]
  },
  {
    id: 'opp-3',
    slug: 'national-pitch-arena-open',
    title: '60-Second Idea Pitch & Storytelling Open',
    category: 'Competitions',
    initiativeSlug: 'speaker-arena',
    type: 'Demo Listing',
    audience: 'All Innovators',
    format: 'Virtual Live Arena',
    deadline: 'Closes in 5 days',
    deadlineDays: 5,
    skills: ['Storytelling', 'Pitching', 'Structured Thinking'],
    eligibility: 'Open to students, early founders, and solo builders.',
    description:
      '[Demonstration Opportunity] No slide decks allowed. Pitch an original solution, social initiative, or product concept in 60 seconds flat to a panel of founders and communicators.',
    highlights: [
      'Real-time structured feedback on clarity and hook',
      'Top speakers invited to mentor future Speaker Arena cohorts',
      'Zero entry fee'
    ]
  },
  {
    id: 'opp-4',
    slug: 'fintech-campus-innovation-brief',
    title: 'Gen-Z Financial Literacy Product Challenge',
    category: 'Hackathons',
    initiativeSlug: 'corporate-challenges',
    type: 'Demo Listing',
    audience: 'Students & Builders',
    format: 'Remote Team Sprint (2–4 Members)',
    deadline: 'Closes in 18 days',
    deadlineDays: 18,
    skills: ['Frontend Dev', 'Product Strategy', 'Behavioral Design'],
    eligibility: 'Teams of 2 to 4 college students or recent graduates.',
    description:
      '[Demonstration Opportunity] Design and prototype an intuitive habit-building experience that helps first-time earners understand budgeting, savings, and compound growth.',
    highlights: [
      'Authentic industry-style product brief',
      'Direct evaluation by product & growth practitioners',
      'Fast-track interview consideration for standout builders'
    ]
  },
  {
    id: 'opp-5',
    slug: 'ai-study-companion-collab',
    title: 'Co-Builder Call: Open-Source Syllabus Navigator',
    category: 'Startup Projects',
    initiativeSlug: 'startup-lab',
    type: 'Demo Listing',
    audience: 'Creators & Developers',
    format: 'Remote Co-Building',
    deadline: 'Closes in 12 days',
    deadlineDays: 12,
    skills: ['React / TypeScript', 'NLP / LLMs', 'Technical Writing'],
    eligibility: 'Builders looking for a weekend/evening shipping squad.',
    description:
      '[Demonstration Opportunity] Join a 3-person student squad building a clean, open-source tool that maps university syllabi to free project-based learning resources.',
    highlights: [
      'Transparent GitHub collaboration from day one',
      'Shared ownership & public launch roadmap',
      'Weekly accountability check-ins via Startup Lab'
    ]
  },
  {
    id: 'opp-6',
    slug: 'growth-community-fellowship',
    title: 'Ecosystem & Community Operations Fellow',
    category: 'Internships',
    initiativeSlug: 'peer-mentorship',
    type: 'Demo Listing',
    audience: 'Students',
    format: 'Remote • Part-Time (10 hrs/wk)',
    deadline: 'Closes in 21 days',
    deadlineDays: 21,
    skills: ['Operations', 'Content Systems', 'Stakeholder Outreach'],
    eligibility: 'Organized, empathetic communicators passionate about youth ecosystems.',
    description:
      '[Demonstration Opportunity] Work alongside program leads to coordinate Peer Mentorship Circles, curate learning digests, and onboard new campus communities.',
    highlights: [
      'Hands-on ecosystem building experience',
      'Cross-functional exposure to partnerships and programming',
      'Structured mentorship & letter of completion'
    ]
  }
];

const COLLAB_PROJECTS = [
  {
    id: 'proj-1',
    title: 'CampusPulse — Peer Skill Exchange Network',
    stage: 'MVP Prototype',
    lead: 'Aarav M. (3rd Year CS • Illustrative Profile)',
    summary:
      'A lightweight platform helping college students trade 1-hour micro-skills (e.g., Figma basics for Python debugging) within their own campus.',
    lookingFor: ['Frontend', 'Design'],
    tags: ['EdTech', 'Community', 'React'],
    commitment: '6–8 hrs/week'
  },
  {
    id: 'proj-2',
    title: 'GreenRoute — Micro-Logistics for Local Artisans',
    stage: 'Customer Discovery',
    lead: 'Meera K. (Economics & Design • Illustrative Profile)',
    summary:
      'Connecting regional craft clusters with pooled sustainable packaging and direct-to-campus pop-up exhibitions.',
    lookingFor: ['Growth', 'Operations'],
    tags: ['Sustainability', 'Supply Chain', 'Social Impact'],
    commitment: '5 hrs/week'
  },
  {
    id: 'proj-3',
    title: 'VeriPitch — Asynchronous Pitch Deck Feedback Room',
    stage: 'Early Concept',
    lead: 'Rohan S. (Product Builder • Illustrative Profile)',
    summary:
      'Structured peer review tool where student founders upload 3-minute pitch walkthroughs and get timestamped clarity scores.',
    lookingFor: ['AI/ML', 'Frontend', 'Design'],
    tags: ['Creator Tools', 'AI/ML', 'Startups'],
    commitment: '8–10 hrs/week'
  },
  {
    id: 'proj-4',
    title: 'OpenLab Notes — Collaborative Research Digests',
    stage: 'Beta Testing',
    lead: 'Ananya T. (Biotech Undergrad • Illustrative Profile)',
    summary:
      'Translating dense academic papers into visual, beginner-friendly 5-minute interactive summaries for undergraduate researchers.',
    lookingFor: ['Design', 'Growth'],
    tags: ['Science', 'Knowledge', 'Open Source'],
    commitment: '4–6 hrs/week'
  }
];

const SPEAKER_PROMPTS = [
  {
    category: 'Vision & Storytelling',
    prompt: 'Explain a complex idea from your field to a curious 12-year-old in 30 seconds.',
    tip: 'Use one concrete everyday analogy instead of technical jargon.'
  },
  {
    category: 'Founder Pitch',
    prompt: 'Pitch a campus problem you experience every week and how you would solve it.',
    tip: 'Start with the pain point in the first 7 seconds, then state your solution.'
  },
  {
    category: 'Leadership & Values',
    prompt: 'Describe a moment when a setback or failure taught you something a success never could.',
    tip: 'Keep the backstory brief (10s) and spend 20s on the insight and action.'
  },
  {
    category: 'Future Thinking',
    prompt: 'What is one skill every young professional will need in 2030 that schools rarely teach today?',
    tip: 'Name the skill clearly upfront, give one reason why, and end with a memorable line.'
  },
  {
    category: 'Community Impact',
    prompt: 'Why does human connection still matter in an era of hyper-automated AI tools?',
    tip: 'Anchor your answer in trust, shared accountability, or lived empathy.'
  }
];

const CAMPUS_STORIES = [
  {
    id: 'story-1',
    tag: 'Illustrative Chapter Blueprint',
    campus: 'Engineering & Design Cohort',
    title: 'How a 6-member student core turned Friday evenings into a 120-builder Product Sprint',
    summary:
      'Instead of passive guest lectures, student leads paired first-year coders with senior UI designers to ship 14 working prototypes in 4 weeks.',
    outcome: '14 Live Prototypes • Peer-Led Mentorship'
  },
  {
    id: 'story-2',
    tag: 'Illustrative Chapter Blueprint',
    campus: 'Liberal Arts & Commerce Circle',
    title: 'Breaking stage fear through weekly 30-second Speaker Arena open mics',
    summary:
      'Students practiced impromptu structured storytelling without slide decks, dramatically improving case competition and interview clarity.',
    outcome: 'Weekly Open Mic • Structured Peer Rubrics'
  },
  {
    id: 'story-3',
    tag: 'Illustrative Chapter Blueprint',
    campus: 'Inter-Collegiate Innovation Challenge',
    title: 'Bridging local startups with campus problem-solvers over a 48-hour brief',
    summary:
      'Three early-stage founders shared real user-onboarding bottlenecks; student squads delivered actionable UX audits and working frontend demos.',
    outcome: 'Real Problem Briefs • Proof-of-Work Portfolios'
  }
];

const AUDIENCE_JOURNEYS = {
  student: {
    id: 'student',
    label: "I'm a student.",
    shortTitle: 'Students & Emerging Talent',
    icon: GraduationCap,
    headline: 'Turn classroom potential into real-world proof of work.',
    description:
      'Step beyond passive resumes. Join Campus Chapters, sharpen your voice in the Speaker Arena, build in interdisciplinary Startup Labs, and connect with peers who push you forward.',
    highlights: [
      'Discover curated competitions, skill sprints & student fellowships',
      'Find teammates for hackathons and zero-to-one projects',
      'Build communication confidence through live speaking challenges'
    ],
    recommendedSlug: 'campus-chapters',
    ctaLabel: 'Take the Opportunity DNA Quiz',
    ctaAction: 'dna'
  },
  institution: {
    id: 'institution',
    label: "I'm an institution.",
    shortTitle: 'Colleges & Educational Institutions',
    icon: Building2,
    headline: 'Transform your campus into an active innovation & industry hub.',
    description:
      'Partner with InteractUp to launch structured Campus Chapters, co-host practitioner-led Skill Sprints, and give students direct exposure to corporate problem statements.',
    highlights: [
      'Student-led, faculty-supported Campus Chapter frameworks',
      'Industry-aligned workshops that complement academic curricula',
      'Inter-collegiate showcases, speaker arenas & innovation challenges'
    ],
    recommendedSlug: 'campus-chapters',
    ctaLabel: 'Explore Institutional Partnerships',
    ctaAction: 'partnerships'
  },
  company: {
    id: 'company',
    label: "I'm a company.",
    shortTitle: 'Companies, Brands & Partners',
    icon: Briefcase,
    headline: 'Engage high-agency youth builders through real problem-solving.',
    description:
      'Move beyond traditional campus recruitment. Co-create Corporate Innovation Challenges, sponsor high-impact sprints, and discover emerging talent through authentic proof of skill.',
    highlights: [
      'Custom case sprints & hackathons tailored to your product briefs',
      'Authentic campus brand presence through value-first learning',
      'Direct access to motivated, self-selecting student builders'
    ],
    recommendedSlug: 'corporate-challenges',
    ctaLabel: 'Launch a Partner Brief',
    ctaAction: 'partnerships'
  },
  creator: {
    id: 'creator',
    label: "I'm a creator or entrepreneur.",
    shortTitle: 'Creators, Builders & Founders',
    icon: Rocket,
    headline: 'Find your co-builders, test your pitch, and ship faster.',
    description:
      'Whether you are validating an early startup concept or building an open-source community project, InteractUp connects you with collaborators, mentors, and live pitch rooms.',
    highlights: [
      'Recruit technical, design, and growth collaborators in the Startup Lab',
      'Stress-test your narrative in the Speaker & Pitch Arena',
      'Access peer accountability circles of fellow builders'
    ],
    recommendedSlug: 'startup-lab',
    ctaLabel: 'Browse Co-Building Projects',
    ctaAction: 'community'
  }
};

// --- NEW SIGNATURE TOOL FOR COLLEGES: CAMPUS CHAPTER & IMPACT SIMULATOR ---
const CampusChapterSimulator = ({ onLogActivity, onNavigate }) => {
  const [campusSize, setCampusSize] = useState(1200);
  const [selectedTracks, setSelectedTracks] = useState(['Speaker Arena', 'Skill Sprints', 'Startup Lab']);
  const [collegeName, setCollegeName] = useState('');
  const [proposalGenerated, setProposalGenerated] = useState(false);

  const availableTracks = [
    { id: 'Speaker Arena', desc: 'Bi-weekly 30s & 3-min public speaking & pitch labs', cadence: '2x / Month' },
    { id: 'Skill Sprints', desc: 'Practitioner-led hands-on workshops (Tech, Design, Strategy)', cadence: 'Monthly' },
    { id: 'Startup Lab', desc: 'Cross-department student MVP & venture co-building squads', cadence: 'Semester Track' },
    { id: 'Corporate Challenges', desc: 'Industry-sponsored real-world problem hackathons', cadence: '1x / Semester' }
  ];

  const toggleTrack = (id) => {
    setSelectedTracks((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((t) => t !== id) : prev) : [...prev, id]
    );
  };

  const recommendedCoreTeam = campusSize < 800 ? '5–7 Student Leads' : campusSize < 2500 ? '8–12 Student Leads' : '12–16 Student Leads';
  const semesterEvents = selectedTracks.length * 3;

  const handleGenerate = (e) => {
    e.preventDefault();
    setProposalGenerated(true);
    onLogActivity?.(`Generated Campus Chapter Blueprint${collegeName ? ` for ${collegeName}` : ''}`, '+150 XP');
  };

  return (
    <div className="rounded-3xl border border-[#34D399]/30 bg-[#111936]/90 p-6 sm:p-10 backdrop-blur-xl shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#34D399]/15 px-3 py-1 text-xs font-mono text-[#34D399] border border-[#34D399]/30">
            <Building2 className="h-3.5 w-3.5" /> For Colleges & Educational Institutions
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
            Campus Chapter & Semester Rollout Simulator
          </h3>
          <p className="text-sm text-[#8995AA] mt-1">
            Configure your student body size and focus tracks to generate an actionable semester architecture.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Controls */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex justify-between text-xs font-mono mb-2">
              <span className="text-[#8995AA]">ACTIVE STUDENT BODY SIZE</span>
              <span className="text-[#34D399] font-bold">{campusSize.toLocaleString()} Students</span>
            </div>
            <input
              type="range"
              min={300}
              max={6000}
              step={100}
              value={campusSize}
              onChange={(e) => setCampusSize(Number(e.target.value))}
              className="w-full accent-[#34D399] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#8995AA] mt-1">
              <span>300 (Boutique Institute)</span>
              <span>3,000 (Mid-Size Campus)</span>
              <span>6,000+ (University)</span>
            </div>
          </div>

          <div>
            <span className="block text-xs font-mono uppercase text-[#8995AA] mb-3">
              Select Semester Ecosystem Tracks (Choose 1–4)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {availableTracks.map((tr) => {
                const active = selectedTracks.includes(tr.id);
                return (
                  <button
                    key={tr.id}
                    type="button"
                    onClick={() => toggleTrack(tr.id)}
                    className={`text-left rounded-2xl border p-4 transition ${
                      active
                        ? 'border-[#34D399] bg-[#34D399]/15'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-white">{tr.id}</span>
                      <span className="text-[10px] font-mono text-[#34D399]">{tr.cadence}</span>
                    </div>
                    <p className="text-xs text-[#8995AA] mt-1">{tr.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-3 pt-2">
            <input
              type="text"
              value={collegeName}
              onChange={(e) => setCollegeName(e.target.value)}
              placeholder="Enter Institution Name (Optional for preview)..."
              className="flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-[#8995AA] focus:border-[#34D399] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-[#34D399] px-6 py-2.5 text-xs font-bold text-[#0B1020] hover:bg-[#5ce0b0] transition"
            >
              Generate Semester Blueprint
            </button>
          </form>
        </div>

        {/* Right Live Blueprint Output */}
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0B1020]/85 p-6 flex flex-col justify-between space-y-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#34D399]">
              Recommended Governance Architecture
            </span>
            <h4 className="font-display text-xl font-bold text-white mt-1">
              {collegeName ? `${collegeName} Chapter` : 'Custom Campus Chapter Model'}
            </h4>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                <span className="text-[10px] font-mono text-[#8995AA] block">STUDENT CORE</span>
                <span className="font-display text-sm font-bold text-white">{recommendedCoreTeam}</span>
              </div>
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                <span className="text-[10px] font-mono text-[#8995AA] block">SEMESTER CADENCE</span>
                <span className="font-display text-sm font-bold text-[#34D399]">{semesterEvents} Structured Sessions</span>
              </div>
            </div>

            <div className="mt-5 space-y-2 text-xs text-[#F5F7FC]/85">
              <p className="font-mono text-[11px] text-[#8995AA] uppercase">Included Institutional Support:</p>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#34D399]" />
                <span>Faculty Advisor & Student Lead Onboarding Kit</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#34D399]" />
                <span>Access to InteractUp Speaker & Practitioner Network</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#34D399]" />
                <span>Inter-Collegiate Demo Day & Challenge Eligibility</span>
              </div>
            </div>
          </div>

          {proposalGenerated ? (
            <div className="rounded-xl border border-[#34D399]/40 bg-[#34D399]/10 p-3.5 text-xs text-[#34D399] space-y-2">
              <p className="font-semibold">✓ Blueprint locked into your Growth Passport!</p>
              <button
                onClick={() => onNavigate('partnerships')}
                className="inline-flex items-center gap-1 underline font-bold text-white"
              >
                Proceed to Institutional Onboarding Form →
              </button>
            </div>
          ) : (
            <button
              onClick={() => onNavigate('partnerships')}
              className="w-full rounded-full border border-[#34D399]/40 py-2.5 text-xs font-semibold text-[#34D399] hover:bg-[#34D399]/10 transition"
            >
              Request Official Chapter Deck →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// --- NEW SIGNATURE TOOL FOR COMPANIES: BRAND & TALENT CO-CREATION STUDIO ---
const BrandCoCreationStudio = ({ onLogActivity, onNavigate }) => {
  const [objective, setObjective] = useState('hiring');
  const [duration, setDuration] = useState('2-Week Sprint');
  const [brandName, setBrandName] = useState('');
  const [briefSaved, setBriefSaved] = useState(false);

  const objectives = {
    hiring: {
      title: 'Proof-of-Skill Talent Discovery',
      format: 'Corporate Innovation Challenge + Live Jury',
      deliverables: [
        'Custom real-world problem brief co-authored with your product/tech leads',
        'Curated shortlists based on working prototypes & structured thinking',
        'Direct final-round interview fast-track for top builders'
      ]
    },
    product: {
      title: 'Gen-Z Product & UX Co-Creation',
      format: 'Rapid Design & User-Research Sprint',
      deliverables: [
        'Fresh product concepts, usability audits & youth market insights',
        'Interactive Figma prototypes & 3-minute video walkthroughs',
        'Direct focus-group feedback from multi-campus student cohorts'
      ]
    },
    brand: {
      title: 'Authentic Campus Ecosystem Presence',
      format: 'Sponsored Skill Sprint + Campus Chapter Showcase',
      deliverables: [
        'Practitioner-led workshops powered by your engineering/design team',
        'High-trust brand affinity through genuine skill enablement',
        'Co-branded digital showcase across participating chapters'
      ]
    }
  };

  const currentObj = objectives[objective];

  const handleSaveBrief = () => {
    setBriefSaved(true);
    onLogActivity?.(`Configured Corporate Co-Creation Brief${brandName ? ` (${brandName})` : ''}`, '+150 XP');
  };

  return (
    <div className="rounded-3xl border border-[#A78BFA]/30 bg-[#111936]/90 p-6 sm:p-10 backdrop-blur-xl shadow-2xl">
      <div className="border-b border-white/10 pb-6 mb-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#A78BFA]/15 px-3 py-1 text-xs font-mono text-[#A78BFA] border border-[#A78BFA]/30">
          <Briefcase className="h-3.5 w-3.5" /> For Companies, Brands & Corporate Partners
        </span>
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
          Brand & Talent Co-Creation Studio
        </h3>
        <p className="text-sm text-[#8995AA] mt-1">
          Move beyond passive campus booths. Design an outcome-driven challenge or sprint with InteractUp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-5">
          <div>
            <span className="block text-xs font-mono uppercase text-[#8995AA] mb-2.5">
              1. Select Primary Organizational Objective
            </span>
            <div className="space-y-2.5">
              {Object.entries(objectives).map(([key, val]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => { setObjective(key); setBriefSaved(false); }}
                  className={`w-full text-left rounded-2xl border p-4 transition ${
                    objective === key
                      ? 'border-[#A78BFA] bg-[#A78BFA]/15'
                      : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                  }`}
                >
                  <div className="font-display text-base font-bold text-white">{val.title}</div>
                  <div className="text-xs text-[#A78BFA] mt-0.5">{val.format}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-mono uppercase text-[#8995AA] mb-2">
              2. Preferred Sprint Horizon
            </span>
            <div className="grid grid-cols-3 gap-2.5">
              {['48-Hour Hackathon', '2-Week Sprint', 'Semester Track'].map((dur) => (
                <button
                  key={dur}
                  type="button"
                  onClick={() => setDuration(dur)}
                  className={`rounded-xl border py-2.5 px-3 text-xs font-semibold transition ${
                    duration === dur
                      ? 'border-[#65D9FF] bg-[#65D9FF]/15 text-[#65D9FF]'
                      : 'border-white/10 text-[#8995AA] hover:text-white'
                  }`}
                >
                  {dur}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#0B1020]/85 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-[#A78BFA]">CUSTOM ENGAGEMENT SPEC</span>
            <span className="rounded-full bg-white/10 px-3 py-0.5 text-[11px] font-mono text-[#65D9FF]">
              {duration}
            </span>
          </div>

          <h4 className="font-display text-xl font-bold text-white">{currentObj.title}</h4>
          <p className="text-xs text-[#8995AA]">Format: {currentObj.format}</p>

          <ul className="space-y-2.5 pt-1">
            {currentObj.deliverables.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5F7FC]/90">
                <CheckCircle2 className="h-4 w-4 text-[#A78BFA] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 space-y-3">
            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="Your Company / Brand Name (Optional)..."
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-[#8995AA] focus:border-[#A78BFA] focus:outline-none"
            />
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleSaveBrief}
                className="flex-1 rounded-full bg-[#A78BFA] py-2.5 text-xs font-bold text-[#0B1020] hover:bg-[#b8a1fb] transition"
              >
                {briefSaved ? 'Spec Saved to Passport ✓' : 'Save Spec & Earn +150 XP'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('partnerships')}
                className="rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold text-white hover:border-[#65D9FF]"
              >
                Send to Partnerships →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- NEW SIGNATURE TOOL FOR FOUNDERS: 60-SECOND STARTUP PITCH CANVAS ---
const StartupPitchCanvas = ({ onLogActivity }) => {
  const [startupName, setStartupName] = useState('CampusPulse');
  const [problem, setProblem] = useState('Students struggle to find peer mentors for practical software & design skills on their own campus.');
  const [solution, setSolution] = useState('A 1-to-1 micro-skill exchange matching verified student builders for 45-minute live pairing sessions.');
  const [ask, setAsk] = useState('Looking for 1 React frontend co-builder and 2 campus chapter pilot leads.');
  const [copied, setCopied] = useState(false);

  const handleCopyPitch = () => {
    const formatted = `🚀 ${startupName || 'My Startup Concept'} — 60s InteractUp Pitch\n• Problem: ${problem}\n• Solution: ${solution}\n• Collaboration Ask: ${ask}`;
    try {
      navigator.clipboard?.writeText(formatted);
    } catch (_) {}
    setCopied(true);
    onLogActivity?.(`Crafted Startup Pitch Card: ${startupName || 'Venture Concept'}`, '+100 XP');
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="rounded-3xl border border-[#FBBF24]/30 bg-[#111936]/90 p-6 sm:p-9 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 mb-6">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FBBF24]/15 px-3 py-1 text-xs font-mono text-[#FBBF24] border border-[#FBBF24]/30">
            <Rocket className="h-3.5 w-3.5" /> For Aspiring Entrepreneurs & Builders
          </span>
          <h3 className="font-display text-2xl font-bold text-white mt-2">
            60-Second Startup Pitch Card Builder
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-3.5">
          <div>
            <label className="block text-[11px] font-mono text-[#8995AA] mb-1">VENTURE / PROJECT NAME</label>
            <input
              type="text"
              value={startupName}
              onChange={(e) => setStartupName(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-white focus:border-[#FBBF24] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-[#8995AA] mb-1">THE PAIN POINT (15 SECONDS)</label>
            <textarea
              rows={2}
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-white focus:border-[#FBBF24] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-[#8995AA] mb-1">YOUR SOLUTION (25 SECONDS)</label>
            <textarea
              rows={2}
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-white focus:border-[#FBBF24] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-[#8995AA] mb-1">CO-BUILDER OR MENTOR ASK (20 SECONDS)</label>
            <input
              type="text"
              value={ask}
              onChange={(e) => setAsk(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-white focus:border-[#FBBF24] focus:outline-none"
            />
          </div>
        </div>

        {/* Live Rendered Pitch Artifact */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[#FBBF24]/40 bg-gradient-to-br from-[#172449] via-[#0B1020] to-[#0B1020] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#FBBF24]">
                INTERACTUP STARTUP LAB • PITCH ARTIFACT
              </span>
              <Sparkles className="h-4 w-4 text-[#FBBF24]" />
            </div>
            <h4 className="font-display text-2xl font-bold text-white">
              {startupName || 'Untitled Venture'}
            </h4>
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <span className="font-mono text-[10px] text-rose-300 block mb-0.5">01 / PROBLEM</span>
                <p className="text-[#F5F7FC]/90">{problem}</p>
              </div>
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <span className="font-mono text-[10px] text-[#65D9FF] block mb-0.5">02 / SOLUTION</span>
                <p className="text-[#F5F7FC]/90">{solution}</p>
              </div>
              <div className="rounded-xl bg-[#FBBF24]/10 p-3 border border-[#FBBF24]/30">
                <span className="font-mono text-[10px] text-[#FBBF24] block mb-0.5">03 / COLLABORATION ASK</span>
                <p className="text-white font-medium">{ask}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyPitch}
              className="w-full rounded-full bg-[#FBBF24] py-2.5 text-xs font-bold text-[#0B1020] hover:bg-[#fcd056] transition"
            >
              {copied ? 'Copied Pitch Card & Logged +100 XP ✓' : 'Copy Pitch Card & Log to Passport'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- COMMAND PALETTE (CTRL/CMD + K) FOR INSTANT MULTI-AUDIENCE NAVIGATION ---
const CommandPalette = ({ isOpen, onClose, onNavigate, onSelectLens }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (isOpen) setQuery('');
  }, [isOpen]);

  if (!isOpen) return null;

  const commands = [
    { group: 'Views', label: 'Home — Cinematic Universe', action: () => onNavigate('home') },
    { group: 'Views', label: 'Explore 3D Constellation Universe', action: () => onNavigate('explore') },
    { group: 'Views', label: 'Opportunity Hub (Internships, Sprints, Challenges)', action: () => onNavigate('opportunities') },
    { group: 'Views', label: 'Interactive Labs (DNA Quiz, Speaker Challenge, Simulators)', action: () => onNavigate('labs') },
    { group: 'Views', label: 'Community, Co-Builders & Startup Pitch Canvas', action: () => onNavigate('community') },
    { group: 'Views', label: 'Partnerships (Colleges & Companies)', action: () => onNavigate('partnerships') },
    { group: 'Views', label: 'Growth Passport & Session XP Ledger', action: () => onNavigate('dashboard') },
    { group: 'Audience Lens', label: 'Switch Lens → Students & Young Professionals', action: () => { onSelectLens('student'); onNavigate('home'); } },
    { group: 'Audience Lens', label: 'Switch Lens → Colleges & Educational Institutions', action: () => { onSelectLens('institution'); onNavigate('home'); } },
    { group: 'Audience Lens', label: 'Switch Lens → Companies, Brands & Partners', action: () => { onSelectLens('company'); onNavigate('home'); } },
    { group: 'Audience Lens', label: 'Switch Lens → Founders & Communities', action: () => { onSelectLens('creator'); onNavigate('home'); } }
  ].filter((c) => c.label.toLowerCase().includes(query.toLowerCase()) || c.group.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-[9996] flex items-start justify-center bg-black/75 pt-24 p-4 backdrop-blur-md" onClick={onClose}>
      <div
        className="w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 bg-[#0B1020] shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-[#65D9FF]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to any lab, audience lens, or initiative..."
            className="flex-1 bg-transparent text-sm text-white placeholder-[#8995AA] focus:outline-none"
          />
          <button onClick={onClose} className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-[#8995AA]">
            ESC
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {commands.length === 0 ? (
            <p className="p-6 text-center text-xs text-[#8995AA]">No matching destination found.</p>
          ) : (
            commands.map((cmd, i) => (
              <button
                key={i}
                onClick={() => { cmd.action(); onClose(); }}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs hover:bg-white/10 transition"
              >
                <span className="text-white font-medium">{cmd.label}</span>
                <span className="font-mono text-[10px] text-[#65D9FF]">{cmd.group}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// --- AMBIENT WEB AUDIO SYNTHESIZER (USER-ACTIVATED ONLY) ---
class AmbientSoundEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.masterGain = null;
    this.oscillators = [];
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  start() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!this.ctx) {
        this.ctx = new AudioContext();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.045, this.ctx.currentTime + 2.0);
      this.masterGain.connect(this.ctx.destination);

      // Warm cosmic fifth + ninth harmonic pad (D2, A2, E3, F#3)
      const freqs = [73.42, 110.0, 164.81, 185.0];
      this.oscillators = freqs.map((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(340 + idx * 80, this.ctx.currentTime);

        osc.connect(filter);
        filter.connect(this.masterGain);
        osc.start();
        return osc;
      });

      this.isPlaying = true;
    } catch (e) {
      console.warn('Web Audio unavailable:', e);
    }
  }

  stop() {
    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.6);
        setTimeout(() => {
          this.oscillators.forEach((osc) => {
            try { osc.stop(); osc.disconnect(); } catch (_) {}
          });
          this.oscillators = [];
        }, 650);
      } catch (_) {}
    }
    this.isPlaying = false;
  }
}

// --- CUSTOM MAGNETIC CURSOR FOLLOWER (DESKTOP POINTERS) ---
const CustomCursor = () => {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Disable on touch devices or reduced motion
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let animId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
      }

      const target = e.target;
      const isInteractive =
        target.closest('button') ||
        target.closest('a') ||
        target.closest('[data-interactive="true"]') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'SELECT' ||
        target.tagName === 'TEXTAREA';
      setHovered(Boolean(isInteractive));
    };

    const render = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        const size = hovered ? 46 : 28;
        ringRef.current.style.transform = `translate3d(${ringX - size / 2}px, ${ringY - size / 2}px, 0)`;
      }
      animId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animId);
    };
  }, [hovered, visible]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block">
      <div
        ref={ringRef}
        style={{
          width: hovered ? 46 : 28,
          height: hovered ? 46 : 28,
          transition: 'width 0.2s ease, height 0.2s ease, border-color 0.2s ease, background-color 0.2s ease'
        }}
        className={`fixed top-0 left-0 rounded-full border ${
          hovered
            ? 'border-[#65D9FF] bg-[#65D9FF]/10'
            : 'border-[#65D9FF]/45 bg-transparent'
        }`}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#65D9FF]"
      />
    </div>
  );
};

// --- MAGNETIC BUTTON WRAPPER ---
const MagneticButton = ({ children, onClick, className = '', type = 'button', disabled = false }) => {
  const btnRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (disabled || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.22;
    const deltaY = (e.clientY - centerY) * 0.22;
    setOffset({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <button
      ref={btnRef}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 && offset.y === 0 ? 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)' : 'none'
      }}
      className={className}
    >
      {children}
    </button>
  );
};

// --- CINEMATIC INTRO OVERLAY (WITH INSTANT SKIP & SESSION MEMORY) ---
const CinematicIntro = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const triggerExit = useCallback(() => {
    if (exiting) return;
    setExiting(true);
    try {
      sessionStorage.setItem('interactup_intro_seen', 'true');
    } catch (_) {}
    setTimeout(() => {
      onComplete();
    }, 550);
  }, [exiting, onComplete]);

  useEffect(() => {
    const start = Date.now();
    const duration = 2200;
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(triggerExit, 250);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [triggerExit]);

  return (
    <div
      className={`fixed inset-0 z-[9990] flex flex-col items-center justify-center bg-[#0B1020] transition-opacity duration-500 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Ambient Radial Core */}
      <div className="absolute h-80 w-80 rounded-full bg-gradient-to-tr from-[#65D9FF]/20 via-[#A78BFA]/20 to-transparent blur-3xl animate-pulse" />

      {/* Orbital Rings */}
      <div className="relative flex items-center justify-center mb-8">
        <div
          style={{ animation: 'orbitSpin 9s linear infinite' }}
          className="h-28 w-28 rounded-full border border-[#65D9FF]/30 border-t-[#65D9FF]"
        />
        <div
          style={{ animation: 'orbitSpin 6s linear infinite reverse' }}
          className="absolute h-20 w-20 rounded-full border border-[#A78BFA]/40 border-b-[#A78BFA]"
        />
        <div className="absolute h-3.5 w-3.5 rounded-full bg-[#65D9FF] shadow-[0_0_24px_#65D9FF]" />
      </div>

      {/* Brand Wordmark Reveal */}
      <div className="text-center px-6 relative z-10">
        <p className="text-xs uppercase tracking-[0.35em] text-[#65D9FF] mb-2">
          Initializing Ecosystem
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F7FC]">
          INTERACT<span className="text-[#65D9FF]">UP</span>{' '}
          <span className="text-sm align-top font-mono text-[#A78BFA]">2.0</span>
        </h1>
        <p className="mt-3 text-sm text-[#8995AA]">
          A World of People. A Universe of Possibilities.
        </p>

        {/* Progress Bar */}
        <div className="mx-auto mt-6 h-1 w-48 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-[#65D9FF] to-[#A78BFA] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Instant Skip */}
      <button
        onClick={triggerExit}
        className="absolute bottom-8 right-8 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#8995AA] hover:border-[#65D9FF]/50 hover:text-white transition"
      >
        Skip Intro →
      </button>
    </div>
  );
};

// --- INTERACTIVE 3D CONSTELLATION UNIVERSE CANVAS (HERO & EXPLORE) ---
const UniverseCanvas = ({ interactive = false, selectedSlug = null, onSelectNode = null, filterAudience = 'all', searchQuery = '' }) => {
  const canvasRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, isDragging: false, lastX: 0, lastY: 0, rotY: 0, rotX: 0, zoom: 1 });
  const nodeScreenPositionsRef = useRef([]);

  const filteredInitiatives = useMemo(() => {
    return INITIATIVES.filter((item) => {
      const matchesAudience = filterAudience === 'all' || item.audiences.includes(filterAudience);
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesAudience && matchesSearch;
    });
  }, [filterAudience, searchQuery]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    // Generate ambient starfield particles
    const starCount = 110;
    const stars = Array.from({ length: starCount }, () => ({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z: Math.random() * 2 + 0.3,
      size: Math.random() * 1.8 + 0.4,
      color: Math.random() > 0.35 ? '#65D9FF' : '#A78BFA',
      phase: Math.random() * Math.PI * 2
    }));

    // Map initiatives into 3D spherical coordinates
    const node3D = INITIATIVES.map((init, idx) => {
      const angle = (idx / INITIATIVES.length) * Math.PI * 2;
      const elevation = ((idx % 2 === 0 ? 1 : -1) * 0.38) + Math.sin(idx * 1.7) * 0.18;
      const radius = 0.58;
      return {
        ...init,
        bx: Math.cos(angle) * Math.cos(elevation) * radius,
        by: Math.sin(elevation) * radius,
        bz: Math.sin(angle) * Math.cos(elevation) * radius
      };
    });

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = parent.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let time = 0;

    const project3D = (x, y, z, width, height, rotX, rotY, zoom) => {
      // Rotate Y
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;

      // Rotate X
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;

      const fov = 2.4;
      const scale = (fov / (fov + z2 + 1.2)) * Math.min(width, height) * 0.62 * zoom;
      return {
        sx: width / 2 + x1 * scale,
        sy: height / 2 + y2 * scale,
        scale,
        depth: z2
      };
    };

    const draw = () => {
      time += 0.008;
      const parent = canvas.parentElement;
      const width = parent ? parent.clientWidth : 800;
      const height = parent ? parent.clientHeight : 600;

      ctx.clearRect(0, 0, width, height);

      // Smooth pointer interpolation
      const p = pointerRef.current;
      p.x += (p.targetX - p.x) * 0.06;
      p.y += (p.targetY - p.y) * 0.06;

      const autoRotY = interactive ? p.rotY + time * 0.14 : time * 0.22 + p.x * 0.45;
      const autoRotX = interactive ? p.rotX + Math.sin(time * 0.4) * 0.08 : Math.sin(time * 0.5) * 0.12 - p.y * 0.35;

      // Draw subtle orbital rings
      ctx.save();
      ctx.translate(width / 2, height / 2);
      for (let r = 1; r <= 3; r++) {
        ctx.beginPath();
        const rx = Math.min(width, height) * (0.18 * r) * p.zoom;
        const ry = rx * 0.42;
        ctx.ellipse(0, 0, rx, ry, time * 0.08 * (r % 2 === 0 ? -1 : 1), 0, Math.PI * 2);
        ctx.strokeStyle = r === 2 ? 'rgba(167, 139, 250, 0.12)' : 'rgba(101, 217, 255, 0.10)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();

      // Draw background stars
      stars.forEach((star) => {
        const proj = project3D(
          star.x + Math.sin(time * 0.3 + star.phase) * 0.03,
          star.y + Math.cos(time * 0.25 + star.phase) * 0.03,
          star.z - 0.8,
          width,
          height,
          autoRotX * 0.5,
          autoRotY * 0.5,
          p.zoom
        );
        const twinkle = 0.35 + 0.55 * Math.sin(time * 2 + star.phase);
        ctx.beginPath();
        ctx.arc(proj.sx, proj.sy, star.size, 0, Math.PI * 2);
        ctx.fillStyle = star.color === '#65D9FF'
          ? `rgba(101, 217, 255, ${twinkle * 0.65})`
          : `rgba(167, 139, 250, ${twinkle * 0.65})`;
        ctx.fill();
      });

      // Project all 6 core initiative nodes
      const projectedNodes = node3D.map((node, idx) => {
        const floatOffset = Math.sin(time * 1.4 + idx) * 0.035;
        const proj = project3D(
          node.bx,
          node.by + floatOffset,
          node.bz,
          width,
          height,
          autoRotX,
          autoRotY,
          p.zoom
        );
        const isActive = filteredInitiatives.some((f) => f.slug === node.slug);
        return { ...node, ...proj, isActive };
      });

      nodeScreenPositionsRef.current = projectedNodes;

      // Draw constellation connection edges
      projectedNodes.forEach((node) => {
        node.connections.forEach((targetSlug) => {
          const target = projectedNodes.find((n) => n.slug === targetSlug);
          if (!target) return;
          const bothActive = node.isActive && target.isActive;
          const grad = ctx.createLinearGradient(node.sx, node.sy, target.sx, target.sy);
          grad.addColorStop(0, bothActive ? 'rgba(101, 217, 255, 0.35)' : 'rgba(137, 149, 170, 0.08)');
          grad.addColorStop(1, bothActive ? 'rgba(167, 139, 250, 0.35)' : 'rgba(137, 149, 170, 0.08)');

          ctx.beginPath();
          ctx.moveTo(node.sx, node.sy);
          ctx.lineTo(target.sx, target.sy);
          ctx.strokeStyle = grad;
          ctx.lineWidth = bothActive ? 1.4 : 0.7;
          ctx.stroke();

          // Traveling data pulse along active edges
          if (bothActive) {
            const pulseT = (time * 0.45 + node.bx + 1) % 1;
            const px = node.sx + (target.sx - node.sx) * pulseT;
            const py = node.sy + (target.sy - node.sy) * pulseT;
            ctx.beginPath();
            ctx.arc(px, py, 2, 0, Math.PI * 2);
            ctx.fillStyle = '#65D9FF';
            ctx.fill();
          }
        });
      });

      // Sort back-to-front by depth for proper layering
      const sortedNodes = [...projectedNodes].sort((a, b) => b.depth - a.depth);

      // Draw glowing nodes & labels
      sortedNodes.forEach((node) => {
        const isSelected = selectedSlug === node.slug;
        const isHovered = hoveredNode === node.slug;
        const baseRadius = interactive ? 13 : 9;
        const r = (isSelected || isHovered ? baseRadius * 1.35 : baseRadius) * (node.isActive ? 1 : 0.65);

        // Outer aura
        const aura = ctx.createRadialGradient(node.sx, node.sy, 1, node.sx, node.sy, r * 3.2);
        aura.addColorStop(0, node.isActive ? `${node.color}66` : 'rgba(137,149,170,0.12)');
        aura.addColorStop(1, 'rgba(11, 16, 32, 0)');
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, r * 3.2, 0, Math.PI * 2);
        ctx.fillStyle = aura;
        ctx.fill();

        // Core sphere
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = node.isActive ? '#0B1020' : '#131B33';
        ctx.fill();
        ctx.lineWidth = isSelected || isHovered ? 3 : 2;
        ctx.strokeStyle = node.isActive ? node.color : 'rgba(137,149,170,0.35)';
        ctx.stroke();

        // Inner bright core
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, r * 0.42, 0, Math.PI * 2);
        ctx.fillStyle = node.isActive ? node.color : 'rgba(137,149,170,0.4)';
        ctx.fill();

        // Node label (shown in interactive mode or when hovered/selected)
        if (interactive || isHovered || isSelected) {
          ctx.font = `${isSelected || isHovered ? '600 13px' : '500 12px'} "Space Grotesk", sans-serif`;
          const textWidth = ctx.measureText(node.title).width;
          const pillW = textWidth + 20;
          const pillH = 26;
          const pillX = node.sx - pillW / 2;
          const pillY = node.sy + r + 10;

          ctx.fillStyle = isSelected ? 'rgba(101, 217, 255, 0.22)' : 'rgba(11, 16, 32, 0.85)';
          ctx.strokeStyle = isSelected || isHovered ? node.color : 'rgba(255,255,255,0.15)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(pillX, pillY, pillW, pillH, 999);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = node.isActive ? '#F5F7FC' : '#8995AA';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(node.title, node.sx, pillY + pillH / 2);
        }
      });

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [interactive, selectedSlug, hoveredNode, filteredInitiatives]);

  const handlePointerMove = (e) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((clientY - rect.top) / rect.height) * 2 - 1;

    pointerRef.current.targetX = nx;
    pointerRef.current.targetY = ny;

    if (pointerRef.current.isDragging && interactive) {
      const dx = clientX - pointerRef.current.lastX;
      const dy = clientY - pointerRef.current.lastY;
      pointerRef.current.rotY += dx * 0.007;
      pointerRef.current.rotX += dy * 0.007;
      pointerRef.current.lastX = clientX;
      pointerRef.current.lastY = clientY;
    }

    // Hit test nodes for hover feedback
    const mx = clientX - rect.left;
    const my = clientY - rect.top;
    let found = null;
    for (const node of nodeScreenPositionsRef.current) {
      const dist = Math.hypot(mx - node.sx, my - node.sy);
      if (dist < 28) {
        found = node.slug;
        break;
      }
    }
    setHoveredNode(found);
  };

  const handlePointerDown = (e) => {
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    pointerRef.current.isDragging = true;
    pointerRef.current.lastX = clientX;
    pointerRef.current.lastY = clientY;
  };

  const handlePointerUp = (e) => {
    pointerRef.current.isDragging = false;
    if (!onSelectNode || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
    const clientY = e.changedTouches ? e.changedTouches[0].clientY : e.clientY;
    const mx = clientX - rect.left;
    const my = clientY - rect.top;

    for (const node of nodeScreenPositionsRef.current) {
      const dist = Math.hypot(mx - node.sx, my - node.sy);
      if (dist < 30) {
        onSelectNode(node.slug);
        break;
      }
    }
  };

  const adjustZoom = (delta) => {
    pointerRef.current.zoom = Math.max(0.65, Math.min(1.65, pointerRef.current.zoom + delta));
  };

  return (
    <div className="relative h-full w-full select-none">
      <canvas
        ref={canvasRef}
        onMouseMove={handlePointerMove}
        onMouseDown={handlePointerDown}
        onMouseUp={handlePointerUp}
        onTouchStart={handlePointerDown}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
        className={`h-full w-full block ${hoveredNode ? 'cursor-pointer' : interactive ? 'cursor-grab active:cursor-grabbing' : ''}`}
      />
      {interactive && (
        <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1020]/85 px-3 py-1.5 backdrop-blur-md">
          <button
            onClick={() => adjustZoom(-0.15)}
            className="px-2 py-0.5 text-sm font-bold text-[#8995AA] hover:text-white"
            title="Zoom Out"
          >
            −
          </button>
          <span className="text-[11px] font-mono text-[#65D9FF]">DRAG / CLICK NODE</span>
          <button
            onClick={() => adjustZoom(0.15)}
            className="px-2 py-0.5 text-sm font-bold text-[#8995AA] hover:text-white"
            title="Zoom In"
          >
            +
          </button>
        </div>
      )}
    </div>
  );
};

// --- SIGNATURE FEATURE 1: INTERACTUP OPPORTUNITY DNA QUIZ ---
const OpportunityDNAQuiz = ({ onNavigate, onSaveOpportunity, onLogActivity }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    identity: '',
    interest: '',
    skill: '',
    goal: ''
  });
  const [completed, setCompleted] = useState(false);

  const questions = [
    {
      key: 'identity',
      title: 'Step 01 / Identity',
      question: 'Which best describes where you are right now?',
      options: [
        { value: 'undergrad', label: 'Undergraduate Student', desc: 'Exploring paths, building skills & campus network' },
        { value: 'postgrad', label: 'Postgrad / Early Career', desc: 'Transitioning into specialized industry roles' },
        { value: 'founder', label: 'Builder / Aspiring Founder', desc: 'Working on an idea, prototype, or community' },
        { value: 'educator', label: 'Educator / Ecosystem Partner', desc: 'Connecting institutions or organizations with youth' }
      ]
    },
    {
      key: 'interest',
      title: 'Step 02 / Curiosity Vector',
      question: 'Which domain gives you the most energy?',
      options: [
        { value: 'tech', label: 'Product, Tech & AI Building', desc: 'Shipping software, prototypes, and digital tools' },
        { value: 'design', label: 'Design, Storytelling & Media', desc: 'Crafting experiences, narratives, and visual systems' },
        { value: 'leadership', label: 'Community, Strategy & Operations', desc: 'Leading chapters, events, and partnerships' },
        { value: 'social', label: 'Social Impact & Entrepreneurship', desc: 'Solving grassroots and civic challenges' }
      ]
    },
    {
      key: 'skill',
      title: 'Step 03 / Current Edge',
      question: 'What is the #1 capability you want to sharpen next?',
      options: [
        { value: 'speaking', label: 'Public Speaking & Pitching', desc: 'Commanding rooms and articulating clear ideas' },
        { value: 'execution', label: 'Zero-to-One Project Execution', desc: 'Turning raw concepts into shipped portfolios' },
        { value: 'network', label: 'Mentorship & Peer Accountability', desc: 'Finding high-caliber peers and industry guides' },
        { value: 'industry', label: 'Real Corporate Problem-Solving', desc: 'Working on authentic company briefs' }
      ]
    },
    {
      key: 'goal',
      title: 'Step 04 / 90-Day Horizon',
      question: 'What milestone would make the next 90 days a win?',
      options: [
        { value: 'lead', label: 'Lead a Campus Initiative', desc: 'Launch or grow a local student community' },
        { value: 'ship', label: 'Ship a Real-World Project', desc: 'Collaborate with a squad and launch an MVP' },
        { value: 'career', label: 'Land an Internship or Fellowship', desc: 'Stand out through demonstrated proof-of-work' },
        { value: 'partner', label: 'Co-Create an Ecosystem Program', desc: 'Bridge my institution or brand with InteractUp' }
      ]
    }
  ];

  const handleSelect = (key, value) => {
    const updated = { ...answers, [key]: value };
    setAnswers(updated);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setCompleted(true);
      onLogActivity?.('Completed Opportunity DNA Diagnostic', '+150 XP');
    }
  };

  // Compute tailored archetype & matched initiatives
  const result = useMemo(() => {
    if (!completed) return null;

    let archetype = 'The Ecosystem Architect';
    let summary = 'You thrive at the intersection of people, structured execution, and community momentum.';
    let matchedSlugs = ['campus-chapters', 'peer-mentorship', 'skill-sprints'];

    if (answers.skill === 'speaking' || answers.interest === 'design') {
      archetype = 'The Narrative Catalyst';
      summary = 'Your superpower lies in turning complex concepts into compelling stories that rally teams and audiences.';
      matchedSlugs = ['speaker-arena', 'campus-chapters', 'skill-sprints'];
    } else if (answers.interest === 'tech' || answers.goal === 'ship') {
      archetype = 'The Zero-to-One Builder';
      summary = 'You learn best by shipping tangible artifacts with high-agency squads rather than sitting on the sidelines.';
      matchedSlugs = ['startup-lab', 'skill-sprints', 'corporate-challenges'];
    } else if (answers.skill === 'industry' || answers.goal === 'career') {
      archetype = 'The Applied Problem-Solver';
      summary = 'You are ready to bridge academic theory with authentic industry challenges and proof-of-work portfolios.';
      matchedSlugs = ['corporate-challenges', 'skill-sprints', 'peer-mentorship'];
    }

    const matchedInitiatives = matchedSlugs
      .map((slug) => INITIATIVES.find((i) => i.slug === slug))
      .filter(Boolean);

    const reasons = {
      'campus-chapters': 'Matches your drive to build community momentum and lead peers locally.',
      'skill-sprints': 'Gives you fast, practitioner-led workshops to build tangible portfolio artifacts.',
      'speaker-arena': 'Directly sharpens your live articulation, pitching, and executive presence.',
      'startup-lab': 'Connects you with co-builders to turn your concepts into validated prototypes.',
      'corporate-challenges': 'Puts real-world company problem statements in front of you for proof-of-skill hiring.',
      'peer-mentorship': 'Pairs you with a curated small circle for bi-weekly guidance and accountability.'
    };

    return { archetype, summary, matchedInitiatives, reasons };
  }, [completed, answers]);

  const resetQuiz = () => {
    setAnswers({ identity: '', interest: '', skill: '', goal: '' });
    setStep(0);
    setCompleted(false);
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[#111936]/90 p-6 sm:p-10 backdrop-blur-xl shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#65D9FF]/10 px-3 py-1 text-xs font-medium text-[#65D9FF] border border-[#65D9FF]/25">
            <Sparkles className="h-3.5 w-3.5" /> Signature Diagnostic Tool
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
            InteractUp Opportunity DNA
          </h3>
          <p className="text-sm text-[#8995AA] mt-1">
            Answer 4 quick calibration questions to map your personalized ecosystem roadmap.
          </p>
        </div>

        {!completed ? (
          <div className="flex items-center gap-2">
            {questions.map((_, idx) => (
              <div
                key={idx}
                className={`h-2 rounded-full transition-all ${
                  idx === step
                    ? 'w-8 bg-[#65D9FF]'
                    : idx < step
                    ? 'w-4 bg-[#A78BFA]'
                    : 'w-4 bg-white/15'
                }`}
              />
            ))}
          </div>
        ) : (
          <button
            onClick={resetQuiz}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#F5F7FC] hover:border-[#65D9FF] transition"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Recalibrate DNA
          </button>
        )}
      </div>

      {!completed ? (
        <div className="animate-fade-up" key={step}>
          <p className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] mb-1">
            {questions[step].title}
          </p>
          <h4 className="font-display text-xl sm:text-2xl font-semibold text-white mb-6">
            {questions[step].question}
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {questions[step].options.map((opt) => {
              const selected = answers[questions[step].key] === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => handleSelect(questions[step].key, opt.value)}
                  className={`group text-left rounded-2xl border p-5 transition-all ${
                    selected
                      ? 'border-[#65D9FF] bg-[#65D9FF]/15'
                      : 'border-white/10 bg-white/[0.03] hover:border-[#65D9FF]/50 hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-semibold text-white group-hover:text-[#65D9FF] transition">
                      {opt.label}
                    </span>
                    <ChevronRight className="h-5 w-5 text-[#8995AA] group-hover:text-[#65D9FF] group-hover:translate-x-1 transition" />
                  </div>
                  <p className="mt-1.5 text-sm text-[#8995AA]">{opt.desc}</p>
                </button>
              );
            })}
          </div>

          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="mt-6 text-xs font-medium text-[#8995AA] hover:text-white transition"
            >
              ← Previous Question
            </button>
          )}
        </div>
      ) : (
        <div className="animate-fade-up space-y-8">
          {/* Archetype Result Banner */}
          <div className="rounded-2xl border border-[#65D9FF]/30 bg-gradient-to-r from-[#65D9FF]/15 via-[#A78BFA]/10 to-transparent p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-[#65D9FF]">
                  Your Opportunity DNA Profile
                </p>
                <h4 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                  {result.archetype}
                </h4>
                <p className="text-sm sm:text-base text-[#F5F7FC]/85 mt-2 max-w-2xl">
                  {result.summary}
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-[#0B1020]/80 px-4 py-3 text-right">
                <span className="text-[11px] font-mono text-[#8995AA] block">ROADMAP HORIZON</span>
                <span className="font-display text-lg font-bold text-[#A78BFA]">90-Day Sprint</span>
              </div>
            </div>
          </div>

          {/* 3-Step Visual Growth Roadmap */}
          <div>
            <h5 className="font-display text-sm uppercase tracking-wider text-[#8995AA] mb-4">
              Your Recommended 3-Phase Initiative Roadmap
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {result.matchedInitiatives.map((init, idx) => (
                <div
                  key={init.slug}
                  className="relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1020]/70 p-5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-mono text-[#65D9FF]">
                        PHASE 0{idx + 1}
                      </span>
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: init.color }}
                      />
                    </div>
                    <h6 className="font-display text-lg font-bold text-white">{init.title}</h6>
                    <p className="mt-2 text-xs text-[#F5F7FC]/80 leading-relaxed">
                      <strong className="text-[#65D9FF]">Why it fits:</strong>{' '}
                      {result.reasons[init.slug]}
                    </p>
                  </div>

                  <button
                    onClick={() => onNavigate('initiative-detail', init.slug)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#65D9FF] hover:underline"
                  >
                    Explore {init.title} <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// --- SIGNATURE FEATURE 3: 30-SECOND SPEAKER CHALLENGE ---
const SpeakerChallenge = ({ onLogActivity }) => {
  const [promptIdx, setPromptIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [micError, setMicError] = useState('');
  const [scores, setScores] = useState({ clarity: 4, hook: 4, pacing: 3, conviction: 4 });
  const [submittedScore, setSubmittedScore] = useState(false);

  const audioStreamRef = useRef(null);
  const analyserIntervalRef = useRef(null);

  const currentPrompt = SPEAKER_PROMPTS[promptIdx];

  const stopMic = useCallback(() => {
    if (analyserIntervalRef.current) {
      clearInterval(analyserIntervalRef.current);
      analyserIntervalRef.current = null;
    }
    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach((t) => t.stop());
      audioStreamRef.current = null;
    }
    setMicActive(false);
    setMicLevel(0);
  }, []);

  const toggleMic = async () => {
    setMicError('');
    if (micActive) {
      stopMic();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioStreamRef.current = stream;
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);

      analyserIntervalRef.current = setInterval(() => {
        analyser.getByteFrequencyData(dataArray);
        const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
        setMicLevel(Math.min(100, Math.round((avg / 128) * 100)));
      }, 80);
    } catch (_) {
      setMicError('Microphone permission unavailable or blocked. You can still run the timed challenge!');
    }
  };

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsRunning(false);
          setIsFinished(true);
          stopMic();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, stopMic]);

  useEffect(() => {
    return () => stopMic();
  }, [stopMic]);

  const nextPrompt = () => {
    setPromptIdx((prev) => (prev + 1) % SPEAKER_PROMPTS.length);
    setSecondsLeft(30);
    setIsRunning(false);
    setIsFinished(false);
    setSubmittedScore(false);
  };

  const resetTimer = () => {
    setSecondsLeft(30);
    setIsRunning(false);
    setIsFinished(false);
    setSubmittedScore(false);
  };

  const handleSaveSelfScore = () => {
    const total = scores.clarity + scores.hook + scores.pacing + scores.conviction;
    setSubmittedScore(true);
    onLogActivity?.(`Completed 30s Speaker Challenge (${total}/20 Self-Score)`, '+100 XP');
  };

  const progressPct = ((30 - secondsLeft) / 30) * 100;

  return (
    <div className="rounded-3xl border border-[#172449]/15 bg-white p-6 sm:p-10 text-[#0B1020] shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6 mb-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#172449] px-3 py-1 text-xs font-medium text-[#65D9FF]">
            <Mic className="h-3.5 w-3.5" /> Speaker & Pitch Arena Lab
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1020] mt-2">
            30-Second Speaker Challenge
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Train crisp articulation under pressure. Speak aloud for 30 seconds, then grade your delivery.
          </p>
        </div>

        <button
          onClick={nextPrompt}
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-[#0B1020] hover:border-[#172449] transition"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Shuffle Prompt
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Prompt Card */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl bg-[#F5F7FC] border border-slate-200/80 p-6">
            <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-semibold">
              Prompt Category • {currentPrompt.category}
            </span>
            <p className="font-display text-xl sm:text-2xl font-bold text-[#0B1020] mt-2 leading-snug">
              “{currentPrompt.prompt}”
            </p>
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-white p-3.5 border border-slate-200/70">
              <Lightbulb className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600">
                <strong>Coach Tip:</strong> {currentPrompt.tip}
              </p>
            </div>
          </div>

          {/* Honest Browser Mic Level Visualizer */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 px-4 py-3">
            <div className="flex items-center gap-3">
              <button
                onClick={toggleMic}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  micActive
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {micActive ? <Mic className="h-3.5 w-3.5" /> : <MicOff className="h-3.5 w-3.5" />}
                {micActive ? 'Live Mic Meter Active' : 'Enable Mic Level Meter'}
              </button>
              <span className="text-[11px] text-slate-500">
                Local browser volume meter only • Audio is never recorded or uploaded
              </span>
            </div>

            {micActive && (
              <div className="flex items-center gap-1 h-4">
                {[15, 30, 45, 60, 75, 90].map((threshold, i) => (
                  <div
                    key={i}
                    className={`w-1.5 rounded-full transition-all duration-75 ${
                      micLevel >= threshold ? 'bg-emerald-500 h-4' : 'bg-slate-200 h-1.5'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
          {micError && <p className="text-xs text-rose-600">{micError}</p>}
        </div>

        {/* Countdown & Self-Assessment */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-2xl bg-[#0B1020] p-6 text-white">
          {!isFinished ? (
            <>
              <div className="relative flex h-40 w-40 items-center justify-center">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="44"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="6"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="44"
                    fill="none"
                    stroke={secondsLeft <= 7 ? '#F43F5E' : '#65D9FF'}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={276.46}
                    strokeDashoffset={276.46 * (progressPct / 100)}
                    className="transition-all duration-300"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-4xl font-bold tabular-nums">
                    {secondsLeft}s
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#8995AA]">
                    {isRunning ? 'Speaking' : 'Ready'}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button
                  onClick={() => setIsRunning(!isRunning)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#65D9FF] px-6 py-2.5 text-xs font-bold text-[#0B1020] hover:bg-[#8be3ff] transition"
                >
                  {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {isRunning ? 'Pause' : secondsLeft === 30 ? 'Start 30s Sprint' : 'Resume'}
                </button>
                <button
                  onClick={resetTimer}
                  className="rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-[#8995AA] hover:text-white transition"
                >
                  Reset
                </button>
              </div>
              <button
                onClick={() => { setIsRunning(false); setIsFinished(true); stopMic(); }}
                className="mt-3 text-[11px] text-[#8995AA] underline hover:text-white"
              >
                Finish Early & Score Delivery
              </button>
            </>
          ) : (
            <div className="w-full space-y-4 animate-fade-up">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-[#65D9FF]">
                  Self-Assessment Scorecard
                </span>
                <span className="font-mono text-xs text-[#A78BFA]">
                  {scores.clarity + scores.hook + scores.pacing + scores.conviction}/20
                </span>
              </div>

              {[
                { key: 'hook', label: 'Opening Hook (First 7s)' },
                { key: 'clarity', label: 'Message Clarity & Structure' },
                { key: 'pacing', label: 'Vocal Pacing & Composure' },
                { key: 'conviction', label: 'Closing Conviction' }
              ].map((item) => (
                <div key={item.key} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#F5F7FC]/85">{item.label}</span>
                    <span className="font-mono text-[#65D9FF]">{scores[item.key]}/5</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={scores[item.key]}
                    onChange={(e) => setScores({ ...scores, [item.key]: Number(e.target.value) })}
                    className="w-full accent-[#65D9FF] cursor-pointer"
                  />
                </div>
              ))}

              <div className="pt-2 flex gap-2">
                {!submittedScore ? (
                  <button
                    onClick={handleSaveSelfScore}
                    className="flex-1 rounded-full bg-[#65D9FF] py-2.5 text-xs font-bold text-[#0B1020] hover:bg-[#8be3ff] transition"
                  >
                    Log Scorecard (+100 XP)
                  </button>
                ) : (
                  <button
                    onClick={nextPrompt}
                    className="flex-1 rounded-full bg-emerald-400 py-2.5 text-xs font-bold text-[#0B1020]"
                  >
                    Logged ✓ Try Next Prompt
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- SIGNATURE FEATURE 7: INTERACTUP GUIDE (FLOATING DISCOVERY ASSISTANT) ---
const InteractUpGuide = ({ onNavigate }) => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'guide',
      text: 'Welcome to InteractUp 2.0! I am your ecosystem navigator. Ask me about Campus Chapters, Skill Sprints, the 30-Second Speaker Challenge, or how colleges and companies collaborate with us.'
    }
  ]);

  const quickPrompts = [
    { label: 'For Students', query: 'What can students do on InteractUp?' },
    { label: 'Campus Chapters', query: 'How do Campus Chapters work?' },
    { label: 'For Companies', query: 'How can companies partner?' },
    { label: 'Opportunity DNA', query: 'Take me to Opportunity DNA' }
  ];

  const handleQuery = (rawText) => {
    const q = rawText.trim();
    if (!q) return;
    const lower = q.toLowerCase();

    const userMsg = { sender: 'user', text: q };
    let reply = {
      sender: 'guide',
      text: 'InteractUp connects students, institutions, companies, and creators through 6 core initiatives: Campus Chapters, Skill Sprints, Speaker & Pitch Arena, Startup Lab, Corporate Innovation Challenges, and Peer Mentorship Circles.'
    };

    if (lower.includes('dna') || lower.includes('quiz') || lower.includes('recommend')) {
      reply = {
        sender: 'guide',
        text: 'The InteractUp Opportunity DNA diagnostic calibrates your interests, skills, and 90-day goals to build a tailored 3-phase roadmap.',
        action: { label: 'Open Opportunity DNA', route: 'labs', slug: 'dna' }
      };
    } else if (lower.includes('chapter') || lower.includes('college') || lower.includes('institution') || lower.includes('campus')) {
      reply = {
        sender: 'guide',
        text: 'Campus Chapters are student-led, faculty-supported innovation hubs inside colleges. Institutions can also use our Campus Rollout Simulator to model semester impact.',
        action: { label: 'Open Campus Simulator', route: 'labs', slug: 'campus-sim' }
      };
    } else if (lower.includes('company') || lower.includes('brand') || lower.includes('corporate') || lower.includes('partner')) {
      reply = {
        sender: 'guide',
        text: 'Companies partner with InteractUp via Corporate Innovation Challenges and sponsored Skill Sprints to evaluate emerging builders through real output.',
        action: { label: 'Open Brand Studio', route: 'labs', slug: 'brand-studio' }
      };
    } else if (lower.includes('speaker') || lower.includes('pitch') || lower.includes('30')) {
      reply = {
        sender: 'guide',
        text: 'The 30-Second Speaker Challenge trains crisp articulation under pressure with randomized prompts, a live countdown, and a self-assessment rubric.',
        action: { label: 'Launch Speaker Lab', route: 'labs', slug: 'speaker' }
      };
    } else if (lower.includes('startup') || lower.includes('founder') || lower.includes('project') || lower.includes('co-builder')) {
      reply = {
        sender: 'guide',
        text: 'In the Startup & Project Lab, builders recruit technical, design, and growth teammates and craft 60-second pitch cards.',
        action: { label: 'Explore Startup Lab', route: 'community' }
      };
    } else if (lower.includes('student') || lower.includes('opportunit') || lower.includes('intern')) {
      reply = {
        sender: 'guide',
        text: 'Students can explore fellowships, design sprints, hackathons, and campus leadership cohorts in our Opportunity Hub.',
        action: { label: 'Browse Opportunities', route: 'opportunities' }
      };
    }

    setMessages((prev) => [...prev, userMsg, reply]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-[9980]">
      {open && (
        <div className="mb-3 w-[340px] sm:w-[380px] overflow-hidden rounded-3xl border border-white/15 bg-[#0B1020]/95 shadow-2xl backdrop-blur-xl animate-fade-up">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#172449]/70 px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#65D9FF]/20 text-[#65D9FF]">
                <Compass className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-white">InteractUp Guide</h4>
                <span className="text-[10px] font-mono text-[#65D9FF]">
                  Verified Platform Navigator
                </span>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="rounded-full p-1 text-[#8995AA] hover:bg-white/10 hover:text-white"
              aria-label="Close Guide"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="max-h-72 overflow-y-auto p-4 space-y-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#65D9FF] text-[#0B1020] font-medium'
                      : 'bg-white/[0.07] text-[#F5F7FC] border border-white/10'
                  }`}
                >
                  {m.text}
                </div>
                {m.action && (
                  <button
                    onClick={() => {
                      onNavigate(m.action.route, m.action.slug || null);
                      setOpen(false);
                    }}
                    className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#A78BFA]/20 border border-[#A78BFA]/40 px-3 py-1 text-[11px] font-semibold text-[#A78BFA] hover:bg-[#A78BFA]/30 transition"
                  >
                    {m.action.label} <ArrowRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Quick Prompts */}
          <div className="flex flex-wrap gap-1.5 px-4 pb-2">
            {quickPrompts.map((qp) => (
              <button
                key={qp.label}
                onClick={() => handleQuery(qp.query)}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#8995AA] hover:border-[#65D9FF]/50 hover:text-white transition"
              >
                {qp.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleQuery(input);
            }}
            className="flex items-center gap-2 border-t border-white/10 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about initiatives, chapters, sprints..."
              className="flex-1 bg-transparent text-xs text-white placeholder-[#8995AA] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-[#65D9FF] p-2 text-[#0B1020] hover:bg-[#8de4ff] transition"
              aria-label="Send message"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="group flex items-center gap-2.5 rounded-full border border-[#65D9FF]/40 bg-[#0B1020]/90 px-4 py-3 text-xs font-semibold text-white shadow-[0_0_30px_rgba(101,217,255,0.25)] backdrop-blur-xl hover:border-[#65D9FF] transition"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#65D9FF] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#65D9FF]" />
        </span>
        <span>{open ? 'Close Guide' : 'InteractUp Guide'}</span>
      </button>
    </div>
  );
};

// --- MAIN APPLICATION ---
export default function App() {
  // Intro state (skip automatically if already seen in this session)
  const [showIntro, setShowIntro] = useState(true);
  // galaxy (Cinema) tabhi mount hota hai jab intro khatam hone lagta hai, taaki warp-in intro ke baad dikhe
  const [revealed, setRevealed] = useState(false);

  // Navigation & Route State
  const [route, setRoute] = useState('home');
  const [routeSlug, setRouteSlug] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  // Global Multi-Audience Lens State ('all' | 'student' | 'institution' | 'company' | 'creator')
  const [activeLens, setActiveLens] = useState('all');

  // Ambient Sound State
  const soundEngineRef = useRef(null);
  const [soundOn, setSoundOn] = useState(false);

  // Interactive State: Audience Journey, Saved Opportunities, Growth Passport Activity Log
  const [selectedAudience, setSelectedAudience] = useState('student');
  const [savedOpps, setSavedOpps] = useState(['opp-1']);
  const [appliedOpps, setAppliedOpps] = useState([]);
  const [joinedInitiatives, setJoinedInitiatives] = useState(['campus-chapters']);
  const [xpPoints, setXpPoints] = useState(250);
  const [activityLog, setActivityLog] = useState([
    { id: 1, title: 'Entered InteractUp 2.0 Digital Universe', badge: '+100 XP', time: 'Session Start' },
    { id: 2, title: 'Bookmarked Campus Chapter Lead Cohort', badge: '+150 XP', time: 'Just now' }
  ]);

  // Toast Notification Banner
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3600);
  }, []);

  const logActivity = useCallback((title, badge = '+50 XP') => {
    const num = parseInt(badge.replace(/\D/g, ''), 10) || 50;
    setXpPoints((prev) => prev + num);
    setActivityLog((prev) => [
      { id: Date.now(), title, badge, time: 'Just now' },
      ...prev
    ]);
    showToast(`${title} (${badge})`);
  }, [showToast]);

  const navigate = useCallback((newRoute, slug = null) => {
    setRoute(newRoute);
    setRouteSlug(slug);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Keyboard shortcut Cmd/Ctrl + K for Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleSound = () => {
    if (!soundEngineRef.current) {
      soundEngineRef.current = new AmbientSoundEngine();
    }
    const playing = soundEngineRef.current.toggle();
    setSoundOn(playing);
  };

  useEffect(() => {
    return () => {
      if (soundEngineRef.current) {
        soundEngineRef.current.stop();
      }
    };
  }, []);

  const toggleSaveOpportunity = (oppId, oppTitle) => {
    setSavedOpps((prev) => {
      const exists = prev.includes(oppId);
      if (exists) {
        showToast(`Removed "${oppTitle}" from saved list`);
        return prev.filter((id) => id !== oppId);
      } else {
        logActivity(`Saved Opportunity: ${oppTitle}`, '+50 XP');
        return [...prev, oppId];
      }
    });
  };

  const handleSelectLens = (lensId) => {
    setActiveLens(lensId);
    if (lensId !== 'all') {
      setSelectedAudience(lensId);
    }
    showToast(`Switched Ecosystem Lens: ${AUDIENCE_LENSES[lensId].pill}`);
  };

  const navItems = [
    { id: 'home', label: 'Home', tag: '01' },
    { id: 'explore', label: 'Universe', tag: '02' },
    { id: 'labs', label: 'Interactive Labs', tag: '03' },
    { id: 'opportunities', label: 'Opportunities', tag: '04' },
    { id: 'community', label: 'Community & Founders', tag: '05' },
    { id: 'partnerships', label: 'Partnerships', tag: '06' },
    { id: 'dashboard', label: 'Growth Passport', tag: '07' },
    { id: 'about', label: 'About & Join', tag: '08' }
  ];

  const currentHeroLens = AUDIENCE_LENSES[activeLens] || AUDIENCE_LENSES.all;

  return (
    <div className="min-h-screen bg-[#0B1020] text-[#F5F7FC] selection:bg-[#65D9FF] selection:text-[#0B1020]">
      <GlobalStyles />
      <div className="noise-overlay" />
      <CustomCursor />
      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNavigate={navigate}
        onSelectLens={handleSelectLens}
      />

      {showIntro && <RubikIntro onReveal={() => setRevealed(true)} onComplete={() => setShowIntro(false)} />}

      {/* TOAST FEEDBACK */}
      {toast && (
        <div className="fixed top-20 left-1/2 z-[9995] -translate-x-1/2 rounded-full border border-[#65D9FF]/40 bg-[#0B1020]/95 px-5 py-2.5 text-xs font-medium text-[#F5F7FC] shadow-2xl backdrop-blur-xl animate-fade-up">
          <span className="text-[#65D9FF] mr-2">✦</span> {toast}
        </div>
      )}

      {/* STICKY GLASS HEADER */}
      <header className="sticky top-0 z-[9900] border-b border-white/10 bg-[#0B1020]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-20">
          {/* Brand Logo */}
          <button
            onClick={() => navigate('home')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#65D9FF] to-[#A78BFA] p-[1px]">
              <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#0B1020] group-hover:bg-transparent transition">
                <Sparkles className="h-4 w-4 text-[#65D9FF] group-hover:text-[#0B1020] transition" />
              </div>
            </div>
            <div>
              <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-white">
                INTERACT<span className="text-[#65D9FF]">UP</span>
              </span>
              <span className="ml-1.5 rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[#A78BFA]">
                2.0
              </span>
            </div>
          </button>

          {/* Desktop Primary Nav */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.slice(0, 7).map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`rounded-full px-3 py-2 text-xs font-medium transition ${
                  route === item.id || (route === 'initiative-detail' && item.id === 'explore')
                    ? 'bg-white/10 text-[#65D9FF]'
                    : 'text-[#8995AA] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Cmd+K Quick Search Trigger */}
            <button
              onClick={() => setCmdOpen(true)}
              title="Open Command Palette (Ctrl+K)"
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-[#8995AA] hover:border-[#65D9FF]/50 hover:text-white transition"
            >
              <Command className="h-3.5 w-3.5 text-[#65D9FF]" />
              <span>Quick Jump</span>
              <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white">⌘K</kbd>
            </button>

            {/* Ambient Sound Toggle */}
            <button
              onClick={toggleSound}
              title={soundOn ? 'Mute Ambient Soundscape' : 'Enable Ambient Soundscape'}
              aria-label="Toggle ambient audio"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                soundOn
                  ? 'border-[#65D9FF] bg-[#65D9FF]/15 text-[#65D9FF]'
                  : 'border-white/15 bg-white/5 text-[#8995AA] hover:text-white'
              }`}
            >
              {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            {/* Saved XP Pill */}
            <button
              onClick={() => navigate('dashboard')}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#F5F7FC] hover:border-[#A78BFA] transition"
            >
              <Award className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span className="font-mono">{xpPoints} XP</span>
            </button>

            {/* Join CTA */}
            <button
              onClick={() => navigate('join')}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#65D9FF] px-4 py-2 text-xs font-bold text-[#0B1020] hover:bg-[#8be3ff] transition"
            >
              Join Ecosystem
            </button>

            {/* Full-Screen Creative Menu Trigger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Open navigation menu"
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#65D9FF] transition"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span className="hidden md:inline">{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* FULL-SCREEN CREATIVE OVERLAY NAVIGATION MENU */}
      {menuOpen && (
        <div className="fixed inset-0 z-[9890] flex flex-col justify-between bg-[#0B1020]/98 pt-24 pb-10 px-6 sm:px-12 backdrop-blur-2xl overflow-y-auto animate-fade-up">
          <div className="mx-auto w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 my-auto">
            <div className="lg:col-span-8 space-y-2">
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#65D9FF] mb-4">
                Universe Directory
              </p>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className="group flex w-full items-baseline gap-4 border-b border-white/10 py-3 text-left transition hover:border-[#65D9FF]"
                >
                  <span className="font-mono text-xs text-[#A78BFA]">{item.tag}</span>
                  <span className="font-display text-2xl sm:text-3xl font-bold text-white group-hover:text-[#65D9FF] group-hover:translate-x-2 transition">
                    {item.label}
                  </span>
                  <ArrowUpRight className="ml-auto h-5 w-5 text-[#8995AA] group-hover:text-[#65D9FF]" />
                </button>
              ))}
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between rounded-3xl border border-white/10 bg-[#172449]/40 p-6">
              <div>
                <span className="text-xs font-mono uppercase text-[#65D9FF]">Tagline</span>
                <p className="font-display text-xl font-bold text-white mt-2">
                  A World of People. A Universe of Possibilities.
                </p>
                <p className="mt-3 text-sm text-[#8995AA] leading-relaxed">
                  Bridging students, educational institutions, companies, and builders through experiential initiatives and real communities.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <button
                  onClick={() => navigate('join')}
                  className="w-full rounded-full bg-[#65D9FF] py-3 text-sm font-bold text-[#0B1020] hover:bg-[#8ae3ff] transition"
                >
                  Join InteractUp
                </button>
                <a
                  href="https://www.interactup.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 text-xs text-[#8995AA] hover:text-white pt-1"
                >
                  Official Reference (interactup.in) <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          ROUTE 1: CINEMATIC HOMEPAGE (/)
      ===================================================================== */}
      {route === 'home' && (
        <main>
          {/* 1. IMMERSIVE FULL-SCREEN 3D UNIVERSE HERO WITH AUDIENCE LENS SWITCHER */}
          {revealed ? <Cinema /> : <div aria-hidden="true" style={{ height: '100svh', background: '#02020f' }} />}
      <Robot />
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#0B1020] border-b border-white/10">
            {/* Interactive 3D Constellation Background */}
            <div className="absolute inset-0 z-0 opacity-90">
              <UniverseCanvas
                interactive={false}
                filterAudience={activeLens}
                onSelectNode={(slug) => navigate('initiative-detail', slug)}
              />
            </div>

            {/* Radial Gradient Vignette for Crisp Typography Legibility */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1020]/60 via-[#0B1020]/45 to-[#0B1020]" />

            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 w-full">
              {/* GLOBAL AUDIENCE LENS BAR */}
              <div className="mb-8">
                <span className="block text-[11px] font-mono uppercase tracking-[0.22em] text-[#8995AA] mb-2.5">
                  Choose Your Ecosystem Lens:
                </span>
                <div className="inline-flex flex-wrap gap-1.5 rounded-2xl sm:rounded-full border border-white/15 bg-[#0B1020]/80 p-1.5 backdrop-blur-xl">
                  {Object.values(AUDIENCE_LENSES).map((lens) => {
                    const isSelected = activeLens === lens.id;
                    return (
                      <button
                        key={lens.id}
                        onClick={() => handleSelectLens(lens.id)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                          isSelected
                            ? 'bg-[#65D9FF] text-[#0B1020] shadow-md'
                            : 'text-[#8995AA] hover:text-white'
                        }`}
                      >
                        {lens.pill}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="max-w-3xl animate-fade-up" key={activeLens}>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#65D9FF]/30 bg-[#0B1020]/80 px-4 py-1.5 text-xs font-mono text-[#65D9FF] backdrop-blur-md mb-5">
                  <span className="h-2 w-2 rounded-full bg-[#65D9FF] animate-ping" />
                  <span>{currentHeroLens.badge}</span>
                </div>

                <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F5F7FC] leading-[1.05]">
                  {currentHeroLens.heroTitlePrefix}{' '}
                  <span className="bg-gradient-to-r from-[#65D9FF] via-[#A78BFA] to-[#34D399] bg-clip-text text-transparent">
                    {currentHeroLens.heroTitleHighlight}
                  </span>
                </h1>

                <p className="mt-6 text-base sm:text-xl text-[#F5F7FC]/85 max-w-2xl leading-relaxed">
                  {currentHeroLens.heroSubtitle}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <MagneticButton
                    onClick={() => navigate(currentHeroLens.primaryCta.route, currentHeroLens.primaryCta.subTab || null)}
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#65D9FF] px-7 py-4 text-sm font-bold text-[#0B1020] shadow-[0_0_35px_rgba(101,217,255,0.35)] hover:bg-[#8fe4ff] transition"
                  >
                    <Compass className="h-4 w-4" />
                    {currentHeroLens.primaryCta.label}
                  </MagneticButton>

                  <MagneticButton
                    onClick={() => navigate(currentHeroLens.secondaryCta.route)}
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.06] px-7 py-4 text-sm font-semibold text-white backdrop-blur-md hover:border-[#A78BFA] hover:bg-white/[0.12] transition"
                  >
                    <Sparkles className="h-4 w-4 text-[#A78BFA]" />
                    {currentHeroLens.secondaryCta.label}
                  </MagneticButton>
                </div>

                {/* Dynamic Telemetry Strip */}
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
                  {currentHeroLens.telemetry.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/10 bg-[#0B1020]/75 px-4 py-3 backdrop-blur-md"
                    >
                      <span className="text-[10px] font-mono uppercase text-[#8995AA] block">
                        {item.label}
                      </span>
                      <span className="font-display text-sm font-bold text-white mt-0.5 block">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Animated Scroll Indicator */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1.5 text-[#8995AA]">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em]">Scroll to Unfold</span>
              <div className="h-7 w-[1px] bg-gradient-to-b from-[#65D9FF] to-transparent animate-pulse" />
            </div>
          </section>
      <Moments />
      <Descent />
      <Stage />

          {/* 2. AUDIENCE-BASED NAVIGATION: "WHAT BRINGS YOU HERE?" */}
          <section id="audience-journeys" className="py-20 sm:py-28 bg-[#0B1020] border-b border-white/10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-12">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A78BFA]">
                  Four Tailored Entryways
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
                  What brings you here?
                </h2>
                <p className="mt-3 text-base text-[#8995AA]">
                  Explore how InteractUp creates distinct, compounding value for every stakeholder in the ecosystem.
                </p>
              </div>

              {/* 4 Interactive Selector Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {Object.values(AUDIENCE_JOURNEYS).map((journey) => {
                  const Icon = journey.icon;
                  const active = selectedAudience === journey.id;
                  return (
                    <button
                      key={journey.id}
                      onClick={() => setSelectedAudience(journey.id)}
                      className={`group text-left rounded-2xl border p-6 transition-all ${
                        active
                          ? 'border-[#65D9FF] bg-gradient-to-b from-[#172449] to-[#0F1733] shadow-[0_0_30px_rgba(101,217,255,0.15)]'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl mb-4 transition ${
                          active
                            ? 'bg-[#65D9FF] text-[#0B1020]'
                            : 'bg-white/10 text-[#65D9FF] group-hover:bg-[#65D9FF]/20'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {journey.label}
                      </h3>
                      <p className="mt-1 text-xs text-[#8995AA]">{journey.shortTitle}</p>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Morphed Journey Panel */}
              {(() => {
                const current = AUDIENCE_JOURNEYS[selectedAudience];
                return (
                  <div className="mt-6 rounded-3xl border border-white/10 bg-[#172449]/45 p-6 sm:p-10 backdrop-blur-xl animate-fade-up" key={current.id}>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                      <div className="lg:col-span-7 space-y-4">
                        <span className="inline-block rounded-full bg-[#65D9FF]/15 px-3 py-1 text-xs font-mono text-[#65D9FF]">
                          {current.shortTitle}
                        </span>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                          {current.headline}
                        </h3>
                        <p className="text-sm sm:text-base text-[#F5F7FC]/80 leading-relaxed">
                          {current.description}
                        </p>
                        <ul className="space-y-2.5 pt-2">
                          {current.highlights.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F5F7FC]/90">
                              <CheckCircle2 className="h-4 w-4 text-[#65D9FF] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-5 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0B1020]/80 p-6">
                        <span className="text-xs font-mono uppercase text-[#8995AA]">
                          Dedicated Interactive Tool
                        </span>
                        <button
                          onClick={() => {
                            if (current.id === 'student') navigate('labs', 'dna');
                            else if (current.id === 'institution') navigate('labs', 'campus-sim');
                            else if (current.id === 'company') navigate('labs', 'brand-studio');
                            else navigate('community');
                          }}
                          className="inline-flex items-center justify-between rounded-xl bg-[#65D9FF] px-5 py-3.5 text-sm font-bold text-[#0B1020] hover:bg-[#8ae3ff] transition"
                        >
                          <span>
                            {current.id === 'student' && 'Launch Opportunity DNA Quiz'}
                            {current.id === 'institution' && 'Open Campus Chapter Simulator'}
                            {current.id === 'company' && 'Open Brand Co-Creation Studio'}
                            {current.id === 'creator' && 'Open Startup Pitch & Collab Board'}
                          </span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => navigate('initiative-detail', current.recommendedSlug)}
                          className="inline-flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-semibold text-white hover:border-[#A78BFA] transition"
                        >
                          <span>Inspect Flagship Initiative</span>
                          <ArrowUpRight className="h-4 w-4 text-[#A78BFA]" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </section>

          {/* 3. ABOUT INTERACTUP — LIGHT EDITORIAL SECTION (#F5F7FC) */}
          <section className="py-24 sm:py-32 bg-[#F5F7FC] text-[#0B1020]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#172449]/10 px-3.5 py-1 text-xs font-mono font-semibold uppercase tracking-wider text-[#172449]">
                    About InteractUp
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1020] mt-4 leading-[1.1]">
                    Bridging human potential and real-world opportunity.
                  </h2>
                  <p className="mt-5 text-base text-slate-600 leading-relaxed">
                    Too often, talented students and emerging builders operate in isolation—separated from practitioners, mentors, and authentic industry challenges until graduation.
                  </p>
                  <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#172449]">
                      <ShieldCheck className="h-4 w-4 text-emerald-600" />
                      <span>Transparency & Integrity Commitment</span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                      InteractUp 2.0 showcases our genuine community-first ecosystem model—connecting Campus Chapters, Skill Sprints, Speaker Arenas, and Innovation Challenges. Where illustrative sample listings or session metrics are displayed for interactive evaluation, they are clearly labeled.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    {
                      num: '01',
                      title: 'Experiential Over Passive',
                      desc: 'We replace one-way webinars with live workshops, 30-second pitch arenas, and co-building sprints where participants ship tangible work.'
                    },
                    {
                      num: '02',
                      title: 'Campus-Rooted Communities',
                      desc: 'Through student-led Campus Chapters, young leaders learn ownership, event operations, and peer mentorship inside their own institutions.'
                    },
                    {
                      num: '03',
                      title: 'Industry-Connected Briefs',
                      desc: 'Companies and organizations collaborate with InteractUp to pose real problem statements, discovering high-agency builders through output.'
                    },
                    {
                      num: '04',
                      title: 'Serendipity by Design',
                      desc: 'A single conversation, teammate match, or mentor feedback loop can redirect a career trajectory. We engineer spaces for those sparks.'
                    }
                  ].map((pillar) => (
                    <div
                      key={pillar.num}
                      className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm hover:shadow-md transition"
                    >
                      <span className="font-mono text-xs font-bold text-indigo-600">
                        PILLAR {pillar.num}
                      </span>
                      <h3 className="font-display text-xl font-bold text-[#0B1020] mt-2">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 4. INTERACTUP UNIVERSE — INTERACTIVE CONSTELLATION MAP */}
          <section className="py-24 sm:py-32 bg-[#0B1020] border-y border-white/10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl">
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#65D9FF]">
                    The Living Constellation
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
                    Six interconnected pillars of growth.
                  </h2>
                  <p className="mt-3 text-base text-[#8995AA]">
                    Drag to rotate the universe or select any initiative node to inspect how our ecosystem works together.
                  </p>
                </div>
                <button
                  onClick={() => navigate('explore')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#65D9FF]/40 bg-[#65D9FF]/10 px-5 py-2.5 text-xs font-bold text-[#65D9FF] hover:bg-[#65D9FF] hover:text-[#0B1020] transition"
                >
                  Open Full-Screen Explorer <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 h-[420px] sm:h-[480px] rounded-3xl border border-white/10 bg-[#070B16] overflow-hidden relative shadow-2xl">
                  <UniverseCanvas
                    interactive={true}
                    onSelectNode={(slug) => navigate('initiative-detail', slug)}
                  />
                </div>

                <div className="lg:col-span-5 space-y-3">
                  {INITIATIVES.map((init) => (
                    <button
                      key={init.slug}
                      onClick={() => navigate('initiative-detail', init.slug)}
                      className="group flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left hover:border-[#65D9FF]/60 hover:bg-white/[0.06] transition"
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className="mt-1.5 h-3 w-3 rounded-full shrink-0"
                          style={{ backgroundColor: init.color, boxShadow: `0 0 12px ${init.color}` }}
                        />
                        <div>
                          <h3 className="font-display text-base font-bold text-white group-hover:text-[#65D9FF] transition">
                            {init.title}
                          </h3>
                          <p className="text-xs text-[#8995AA] mt-0.5 line-clamp-1">
                            {init.tagline}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-[#8995AA] group-hover:text-[#65D9FF] group-hover:translate-x-1 transition shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 5. MULTI-AUDIENCE INTERACTIVE LABS SHOWCASE */}
          <section id="opportunity-dna" className="py-24 sm:py-28 bg-gradient-to-b from-[#0B1020] to-[#172449]">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#65D9FF]">
                    Interactive Experience Suite
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
                    Hands-on tools for every audience.
                  </h2>
                </div>
                <button
                  onClick={() => navigate('labs')}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-xs font-bold text-white hover:bg-[#65D9FF] hover:text-[#0B1020] transition"
                >
                  Open All 4 Interactive Labs <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <OpportunityDNAQuiz
                onNavigate={navigate}
                onSaveOpportunity={toggleSaveOpportunity}
                onLogActivity={logActivity}
              />
            </div>
          </section>

          {/* 6. SIGNATURE FEATURE: 30-SECOND SPEAKER CHALLENGE (LIGHT SECTION) */}
          <section className="py-24 sm:py-28 bg-[#F5F7FC] text-[#0B1020]">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <SpeakerChallenge onLogActivity={logActivity} />
            </div>
          </section>

          {/* 7. CURATED OPPORTUNITY PREVIEW */}
          <section className="py-24 sm:py-28 bg-[#0B1020] border-t border-white/10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#65D9FF]">
                    Opportunity Hub Preview
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
                    Step into active sprints & cohorts.
                  </h2>
                </div>
                <button
                  onClick={() => navigate('opportunities')}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-xs font-bold text-white hover:bg-[#65D9FF] hover:text-[#0B1020] transition"
                >
                  View All Opportunities ({OPPORTUNITIES.length}) <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {OPPORTUNITIES.slice(0, 3).map((opp) => {
                  const isSaved = savedOpps.includes(opp.id);
                  return (
                    <div
                      key={opp.id}
                      className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6 hover:border-[#65D9FF]/50 transition"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-mono ${
                              opp.type === 'Core Program'
                                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                            }`}
                          >
                            {opp.type}
                          </span>
                          <button
                            onClick={() => toggleSaveOpportunity(opp.id, opp.title)}
                            className={`rounded-full p-2 transition ${
                              isSaved ? 'text-[#65D9FF] bg-[#65D9FF]/15' : 'text-[#8995AA] hover:text-white'
                            }`}
                            aria-label="Bookmark opportunity"
                          >
                            <Bookmark className="h-4 w-4 fill-current" />
                          </button>
                        </div>

                        <span className="text-xs font-mono text-[#A78BFA]">{opp.category}</span>
                        <h3 className="font-display text-xl font-bold text-white mt-1">
                          {opp.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-[#8995AA] line-clamp-3">
                          {opp.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                        <span className="text-xs font-mono text-[#65D9FF]">{opp.deadline}</span>
                        <button
                          onClick={() => navigate('opportunities')}
                          className="text-xs font-semibold text-white hover:text-[#65D9FF] inline-flex items-center gap-1"
                        >
                          Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 8. FINAL UNFORGETTABLE CTA */}
          <section className="relative overflow-hidden py-28 sm:py-36 bg-gradient-to-br from-[#172449] via-[#0B1020] to-[#0B1020] border-t border-white/10">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#65D9FF]/15 blur-3xl" />

            <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#65D9FF]">
                A World of People. A Universe of Possibilities.
              </span>
              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-white mt-4 tracking-tight">
                Your next chapter starts here.
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base sm:text-lg text-[#8995AA]">
                Whether you are a student ready to build, an institution empowering learners, or a partner shaping tomorrow’s talent—step into InteractUp.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <MagneticButton
                  onClick={() => navigate('join')}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#65D9FF] px-8 py-4 text-base font-bold text-[#0B1020] shadow-[0_0_40px_rgba(101,217,255,0.4)] hover:bg-[#8de4ff] transition"
                >
                  Join InteractUp <ArrowRight className="h-5 w-5" />
                </MagneticButton>
                <button
                  onClick={() => navigate('partnerships')}
                  className="rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white hover:border-[#A78BFA] transition"
                >
                  Partner With Us
                </button>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* =====================================================================
          NEW ROUTE: INTERACTIVE LABS HUB (/labs) — DEDICATED TOOLS FOR ALL 4 AUDIENCES
      ===================================================================== */}
      {route === 'labs' && (
        <main className="py-16 bg-[#0B1020] min-h-[85vh]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#65D9FF]">
                Multi-Audience Innovation Sandbox
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
                InteractUp Interactive Labs
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#8995AA] max-w-2xl">
                Hands-on tools engineered for students, colleges, corporate partners, and startup builders. Every completed lab logs progress to your Growth Passport.
              </p>
            </div>

            {/* Lab Switcher Tabs */}
            <div className="flex flex-wrap gap-2.5">
              {[
                { id: 'all', label: 'All 4 Labs' },
                { id: 'dna', label: '01 • Opportunity DNA (Students)' },
                { id: 'speaker', label: '02 • 30s Speaker Challenge (All)' },
                { id: 'campus-sim', label: '03 • Campus Rollout Simulator (Colleges)' },
                { id: 'brand-studio', label: '04 • Brand Co-Creation Studio (Companies)' }
              ].map((tab) => {
                const active = (routeSlug || 'all') === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setRouteSlug(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#65D9FF] text-[#0B1020]'
                        : 'border border-white/15 bg-white/5 text-[#8995AA] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-12">
              {(!routeSlug || routeSlug === 'all' || routeSlug === 'dna') && (
                <OpportunityDNAQuiz
                  onNavigate={navigate}
                  onSaveOpportunity={toggleSaveOpportunity}
                  onLogActivity={logActivity}
                />
              )}
              {(!routeSlug || routeSlug === 'all' || routeSlug === 'campus-sim') && (
                <CampusChapterSimulator onLogActivity={logActivity} onNavigate={navigate} />
              )}
              {(!routeSlug || routeSlug === 'all' || routeSlug === 'brand-studio') && (
                <BrandCoCreationStudio onLogActivity={logActivity} onNavigate={navigate} />
              )}
              {(!routeSlug || routeSlug === 'all' || routeSlug === 'speaker') && (
                <SpeakerChallenge onLogActivity={logActivity} />
              )}
            </div>
          </div>
        </main>
      )}

      {/* =====================================================================
          ROUTE 2: INTERACTIVE INITIATIVE EXPLORER (/explore)
      ===================================================================== */}
      {route === 'explore' && (
        <main className="min-h-[85vh] py-12 bg-[#0B1020]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#65D9FF]">
                  Interactive 3D Constellation Explorer
                </span>
                <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mt-1">
                  The InteractUp Universe
                </h1>
              </div>

              {/* Search & Audience Filter */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search className="h-4 w-4 text-[#8995AA] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={routeSlug || ''}
                    onChange={(e) => setRouteSlug(e.target.value)}
                    placeholder="Filter nodes..."
                    className="rounded-full border border-white/15 bg-white/5 pl-10 pr-4 py-2 text-xs text-white placeholder-[#8995AA] focus:border-[#65D9FF] focus:outline-none"
                  />
                </div>
                {['all', 'student', 'institution', 'company', 'creator'].map((aud) => (
                  <button
                    key={aud}
                    onClick={() => setSelectedAudience(aud === 'all' ? 'student' : aud)}
                    className={`rounded-full px-3.5 py-2 text-xs font-medium capitalize transition ${
                      (aud === 'all' && selectedAudience === 'all') || selectedAudience === aud
                        ? 'bg-[#65D9FF] text-[#0B1020] font-bold'
                        : 'border border-white/15 bg-white/5 text-[#8995AA] hover:text-white'
                    }`}
                  >
                    {aud}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 h-[520px] rounded-3xl border border-white/15 bg-[#070B16] overflow-hidden shadow-2xl">
                <UniverseCanvas
                  interactive={true}
                  filterAudience={selectedAudience}
                  searchQuery={routeSlug || ''}
                  onSelectNode={(slug) => navigate('initiative-detail', slug)}
                />
              </div>

              <div className="lg:col-span-4 space-y-4 max-h-[520px] overflow-y-auto pr-1">
                {INITIATIVES.map((init) => (
                  <div
                    key={init.slug}
                    className="rounded-2xl border border-white/10 bg-[#111936] p-5 hover:border-[#65D9FF] transition"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono text-[#65D9FF]">{init.category}</span>
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: init.color }}
                      />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white mt-1">{init.title}</h3>
                    <p className="text-xs text-[#8995AA] mt-1.5">{init.summary}</p>
                    <button
                      onClick={() => navigate('initiative-detail', init.slug)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#65D9FF] hover:underline"
                    >
                      Open Initiative Blueprint <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      )}

      {/* =====================================================================
          ROUTE 3: INITIATIVE DETAIL PAGE (/initiatives/:slug)
      ===================================================================== */}
      {route === 'initiative-detail' && (() => {
        const init = INITIATIVES.find((i) => i.slug === routeSlug) || INITIATIVES[0];
        const isJoined = joinedInitiatives.includes(init.slug);
        return (
          <main className="py-16 bg-[#0B1020]">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <button
                onClick={() => navigate('explore')}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#8995AA] hover:text-[#65D9FF] mb-8"
              >
                ← Back to Universe Explorer
              </button>

              <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#172449]/70 to-[#0B1020] p-8 sm:p-12">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="rounded-full bg-[#65D9FF]/15 border border-[#65D9FF]/30 px-3 py-1 text-xs font-mono text-[#65D9FF]">
                    {init.status}
                  </span>
                  <span className="text-xs font-mono text-[#A78BFA]">{init.category}</span>
                </div>

                <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
                  {init.title}
                </h1>
                <p className="mt-3 text-lg sm:text-xl text-[#65D9FF] font-medium">
                  {init.tagline}
                </p>
                <p className="mt-6 text-base text-[#F5F7FC]/85 leading-relaxed max-w-3xl">
                  {init.summary}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => {
                      if (!isJoined) {
                        setJoinedInitiatives((prev) => [...prev, init.slug]);
                        logActivity(`Expressed Interest in ${init.title}`, '+120 XP');
                      } else {
                        navigate('join');
                      }
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#65D9FF] px-6 py-3.5 text-sm font-bold text-[#0B1020] hover:bg-[#8ce4ff] transition"
                  >
                    {isJoined ? 'Added to Your Passport • Complete Onboarding →' : `Join ${init.title}`}
                  </button>
                  <span className="text-xs font-mono text-[#8995AA]">{init.format}</span>
                </div>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/10 pt-8">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white mb-4">
                      Who This Is Designed For
                    </h3>
                    <ul className="space-y-3">
                      {init.whoItsFor.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F5F7FC]/85">
                          <Users className="h-4 w-4 text-[#65D9FF] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-white mb-4">
                      Key Outcomes & Value
                    </h3>
                    <ul className="space-y-3">
                      {init.outcomes.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F5F7FC]/85">
                          <CheckCircle2 className="h-4 w-4 text-[#A78BFA] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </main>
        );
      })()}

      {/* =====================================================================
          ROUTE 4: OPPORTUNITY HUB (/opportunities)
      ===================================================================== */}
      {route === 'opportunities' && (
        <OpportunityHubView
          savedOpps={savedOpps}
          appliedOpps={appliedOpps}
          onToggleSave={toggleSaveOpportunity}
          onApply={(opp) => {
            if (!appliedOpps.includes(opp.id)) {
              setAppliedOpps((prev) => [...prev, opp.id]);
              logActivity(`Submitted Preview Application: ${opp.title}`, '+200 XP');
            }
          }}
        />
      )}

      {/* =====================================================================
          ROUTE 5: COMMUNITY & PROJECT COLLABORATION (/community)
      ===================================================================== */}
      {route === 'community' && (
        <CommunityCollabView onLogActivity={logActivity} />
      )}

      {/* =====================================================================
          ROUTE 6: PARTNERSHIPS (/partnerships)
      ===================================================================== */}
      {route === 'partnerships' && (
        <PartnershipsView onLogActivity={logActivity} />
      )}

      {/* =====================================================================
          ROUTE 7: GROWTH PASSPORT DASHBOARD (/dashboard)
      ===================================================================== */}
      {route === 'dashboard' && (
        <GrowthPassportView
          xpPoints={xpPoints}
          activityLog={activityLog}
          savedOpps={savedOpps}
          appliedOpps={appliedOpps}
          joinedInitiatives={joinedInitiatives}
          onNavigate={navigate}
        />
      )}

      {/* =====================================================================
          ROUTE 8: ABOUT & JOIN (/about, /join)
      ===================================================================== */}
      {(route === 'about' || route === 'join') && (
        <AboutAndJoinView
          initialTab={route}
          onLogActivity={logActivity}
          onNavigate={navigate}
        />
      )}

      {/* FOOTER */}
      <Connect />
      <Ask />
      <footer className="border-t border-white/10 bg-[#070B16] py-16 text-[#8995AA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5">
              <div className="font-display text-2xl font-bold text-white">
                INTERACT<span className="text-[#65D9FF]">UP</span>{' '}
                <span className="text-xs font-mono text-[#A78BFA]">2.0</span>
              </div>
              <p className="mt-2 text-sm text-[#F5F7FC]/80">
                A World of People. A Universe of Possibilities.
              </p>
              <p className="mt-4 text-xs leading-relaxed max-w-sm">
                Connecting students, educational institutions, companies, and creators through experiential initiatives, peer circles, and real-world challenges.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 text-xs">
              <h4 className="font-display text-sm font-bold text-white mb-3">Ecosystem</h4>
              <button onClick={() => navigate('explore')} className="block hover:text-[#65D9FF]">Explore 3D Universe</button>
              <button onClick={() => navigate('labs')} className="block hover:text-[#65D9FF]">Interactive Labs (All 4 Audiences)</button>
              <button onClick={() => navigate('opportunities')} className="block hover:text-[#65D9FF]">Opportunity Hub</button>
              <button onClick={() => navigate('community')} className="block hover:text-[#65D9FF]">Community & Startup Lab</button>
              <button onClick={() => navigate('dashboard')} className="block hover:text-[#65D9FF]">Growth Passport</button>
            </div>

            <div className="md:col-span-4 space-y-2 text-xs">
              <h4 className="font-display text-sm font-bold text-white mb-3">Collaborate</h4>
              <button onClick={() => navigate('labs', 'campus-sim')} className="block hover:text-[#65D9FF]">Campus Rollout Simulator (Colleges)</button>
              <button onClick={() => navigate('labs', 'brand-studio')} className="block hover:text-[#65D9FF]">Brand Co-Creation Studio (Companies)</button>
              <button onClick={() => navigate('partnerships')} className="block hover:text-[#65D9FF]">Partnership Inquiries</button>
              <button onClick={() => navigate('join')} className="block hover:text-[#65D9FF]">Join InteractUp</button>
              <a
                href="https://www.interactup.in/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#65D9FF] pt-2 hover:underline"
              >
                interactup.in <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[11px]">
            <span>© {new Date().getFullYear()} InteractUp Ecosystem Redesign Experience.</span>
            <span>Interactive Demo listings & session metrics are explicitly labeled for transparency.</span>
          </div>
        </div>
      </footer>

      {/* FLOATING DISCOVERY ASSISTANT */}
      <InteractUpGuide onNavigate={navigate} />
    </div>
  );
}

// ============================================================================
// SUB-PAGE COMPONENTS (OPPORTUNITIES, COMMUNITY, PARTNERSHIPS, DASHBOARD, JOIN)
// ============================================================================

function OpportunityHubView({ savedOpps, appliedOpps, onToggleSave, onApply }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('deadline');
  const [activeOpp, setActiveOpp] = useState(null);

  const categories = ['All', 'Leadership', 'Workshops', 'Competitions', 'Hackathons', 'Startup Projects', 'Internships'];

  const filtered = useMemo(() => {
    return OPPORTUNITIES.filter((opp) => {
      const catOk = category === 'All' || opp.category === category;
      const q = search.trim().toLowerCase();
      const searchOk =
        !q ||
        opp.title.toLowerCase().includes(q) ||
        opp.description.toLowerCase().includes(q) ||
        opp.skills.some((s) => s.toLowerCase().includes(q));
      return catOk && searchOk;
    }).sort((a, b) => {
      if (sortBy === 'deadline') return a.deadlineDays - b.deadlineDays;
      return a.title.localeCompare(b.title);
    });
  }, [search, category, sortBy]);

  return (
    <main className="py-16 bg-[#0B1020] min-h-[85vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#65D9FF]">
            Opportunity Marketplace
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
            Discover sprints, cohorts & challenges.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#8995AA]">
            Core InteractUp programs and clearly marked demonstration listings to preview how learners discover, bookmark, and apply for opportunities.
          </p>
        </div>

        {/* Search, Category Tabs & Sort Bar */}
        <div className="space-y-4 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="h-4 w-4 text-[#8995AA] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, skill (React, UX, Pitching)..."
                className="w-full rounded-full border border-white/15 bg-white/5 pl-11 pr-4 py-2.5 text-sm text-white placeholder-[#8995AA] focus:border-[#65D9FF] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#8995AA]">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-full border border-white/15 bg-[#111936] px-4 py-2 text-white focus:border-[#65D9FF] focus:outline-none"
              >
                <option value="deadline">Earliest Deadline</option>
                <option value="alpha">Alphabetical</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  category === cat
                    ? 'bg-[#65D9FF] text-[#0B1020]'
                    : 'border border-white/10 bg-white/[0.03] text-[#8995AA] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Opportunity Cards Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-12 text-center">
            <p className="font-display text-xl font-bold text-white">No matching opportunities found</p>
            <p className="text-sm text-[#8995AA] mt-2">Try clearing your search filter or switching categories.</p>
            <button
              onClick={() => { setSearch(''); setCategory('All'); }}
              className="mt-4 rounded-full bg-[#65D9FF] px-5 py-2 text-xs font-bold text-[#0B1020]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((opp) => {
              const isSaved = savedOpps.includes(opp.id);
              const isApplied = appliedOpps.includes(opp.id);
              return (
                <div
                  key={opp.id}
                  className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#111936]/75 p-6 hover:border-[#65D9FF]/50 transition"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-mono ${
                          opp.type === 'Core Program'
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {opp.type}
                      </span>
                      <button
                        onClick={() => onToggleSave(opp.id, opp.title)}
                        className={`rounded-full p-2 transition ${
                          isSaved ? 'bg-[#65D9FF]/20 text-[#65D9FF]' : 'text-[#8995AA] hover:text-white'
                        }`}
                        title="Bookmark"
                      >
                        <Bookmark className="h-4 w-4 fill-current" />
                      </button>
                    </div>

                    <span className="text-xs font-mono text-[#A78BFA]">{opp.category} • {opp.format}</span>
                    <h3 className="font-display text-xl font-bold text-white mt-1.5">
                      {opp.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#8995AA] leading-relaxed">
                      {opp.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {opp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-white/5 border border-white/10 px-2 py-0.5 text-[11px] text-[#F5F7FC]/80"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-[#65D9FF]">{opp.deadline}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setActiveOpp(opp)}
                        className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white hover:border-[#65D9FF] transition"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => onApply(opp)}
                        disabled={isApplied}
                        className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                          isApplied
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-[#65D9FF] text-[#0B1020] hover:bg-[#8be3ff]'
                        }`}
                      >
                        {isApplied ? 'Applied ✓' : 'Apply'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Opportunity Detail Modal */}
        {activeOpp && (
          <div className="fixed inset-0 z-[9950] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
            <div className="max-w-2xl w-full rounded-3xl border border-white/15 bg-[#0B1020] p-6 sm:p-8 shadow-2xl animate-fade-up">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-[#65D9FF]">{activeOpp.type} • {activeOpp.category}</span>
                  <h3 className="font-display text-2xl font-bold text-white mt-1">{activeOpp.title}</h3>
                </div>
                <button
                  onClick={() => setActiveOpp(null)}
                  className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm text-[#F5F7FC]/85 leading-relaxed">{activeOpp.description}</p>

              <div className="mt-5 rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2 text-xs">
                <p><strong className="text-[#65D9FF]">Eligibility:</strong> {activeOpp.eligibility}</p>
                <p><strong className="text-[#65D9FF]">Format:</strong> {activeOpp.format}</p>
                <p><strong className="text-[#65D9FF]">Timeline:</strong> {activeOpp.deadline}</p>
              </div>

              <div className="mt-5">
                <h4 className="text-xs font-mono uppercase text-[#A78BFA] mb-2">Program Highlights</h4>
                <ul className="space-y-2">
                  {activeOpp.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-white">
                      <CheckCircle2 className="h-4 w-4 text-[#65D9FF]" /> {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex items-center justify-end gap-3">
                <button
                  onClick={() => setActiveOpp(null)}
                  className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-white"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onApply(activeOpp);
                    setActiveOpp(null);
                  }}
                  className="rounded-full bg-[#65D9FF] px-6 py-2.5 text-xs font-bold text-[#0B1020]"
                >
                  {appliedOpps.includes(activeOpp.id) ? 'Application Submitted ✓' : 'Submit Interest'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

function CommunityCollabView({ onLogActivity }) {
  const [roleFilter, setRoleFilter] = useState('All');
  const [pitchModal, setPitchModal] = useState(null);
  const [pitchNote, setPitchNote] = useState('');
  const [sentPitches, setSentPitches] = useState([]);

  const roles = ['All', 'Frontend', 'Design', 'Growth', 'AI/ML', 'Operations'];

  const visibleProjects = COLLAB_PROJECTS.filter(
    (p) => roleFilter === 'All' || p.lookingFor.includes(roleFilter)
  );

  const handleSendPitch = (e) => {
    e.preventDefault();
    if (!pitchModal || !pitchNote.trim()) return;
    setSentPitches((prev) => [...prev, pitchModal.id]);
    onLogActivity(`Sent Collaboration Note to ${pitchModal.title}`, '+100 XP');
    setPitchNote('');
    setPitchModal(null);
  };

  return (
    <main className="py-16 bg-[#0B1020] min-h-[85vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 60-Second Startup Pitch Card Builder for Aspiring Entrepreneurs */}
        <StartupPitchCanvas onLogActivity={onLogActivity} />

        {/* Project & Startup Collaboration Board */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A78BFA]">
                Startup & Project Lab • Illustrative Collaboration Board
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
                Find your co-builders.
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#8995AA] max-w-2xl">
                Filter student-led prototypes and early venture concepts by needed skills and send a direct collaboration pitch. (Sample builder profiles shown for interactive preview.)
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {roles.map((r) => (
                <button
                  key={r}
                  onClick={() => setRoleFilter(r)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                    roleFilter === r
                      ? 'bg-[#A78BFA] text-[#0B1020]'
                      : 'border border-white/15 bg-white/5 text-[#8995AA] hover:text-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleProjects.map((proj) => {
              const pitched = sentPitches.includes(proj.id);
              return (
                <div
                  key={proj.id}
                  className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#111936]/80 p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="rounded-full bg-[#65D9FF]/15 px-3 py-0.5 text-[11px] font-mono text-[#65D9FF]">
                        {proj.stage}
                      </span>
                      <span className="text-xs font-mono text-[#8995AA]">{proj.commitment}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">{proj.title}</h3>
                    <p className="text-xs text-[#A78BFA] mt-1">{proj.lead}</p>
                    <p className="mt-3 text-sm text-[#F5F7FC]/80 leading-relaxed">{proj.summary}</p>

                    <div className="mt-4">
                      <span className="text-[11px] font-mono uppercase text-[#8995AA] block mb-2">
                        Looking For Collaborators In:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {proj.lookingFor.map((role) => (
                          <span
                            key={role}
                            className="rounded-full border border-[#A78BFA]/40 bg-[#A78BFA]/15 px-3 py-0.5 text-xs font-semibold text-[#A78BFA]"
                          >
                            + {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                    <div className="flex gap-2">
                      {proj.tags.map((t) => (
                        <span key={t} className="text-[11px] text-[#8995AA]">#{t}</span>
                      ))}
                    </div>
                    <button
                      onClick={() => setPitchModal(proj)}
                      disabled={pitched}
                      className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                        pitched
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-[#65D9FF] text-[#0B1020] hover:bg-[#8be3ff]'
                      }`}
                    >
                      {pitched ? 'Pitch Sent ✓' : 'Pitch Collaboration'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Illustrative Campus Chapter Stories */}
        <div className="pt-4">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#34D399]">
            Ecosystem Field Notes • Illustrative Chapter Blueprints
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white mt-2 mb-6">
            How campus circles turn ideas into momentum
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAMPUS_STORIES.map((story) => (
              <div key={story.id} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 flex flex-col justify-between">
                <div>
                  <span className="inline-block rounded-full bg-[#34D399]/15 px-2.5 py-0.5 text-[10px] font-mono text-[#34D399]">
                    {story.tag}
                  </span>
                  <p className="text-xs font-mono text-[#8995AA] mt-2">{story.campus}</p>
                  <h3 className="font-display text-lg font-bold text-white mt-1.5 leading-snug">
                    {story.title}
                  </h3>
                  <p className="mt-2.5 text-xs text-[#F5F7FC]/80 leading-relaxed">{story.summary}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-white/10 text-[11px] font-mono text-[#65D9FF]">
                  {story.outcome}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pitch Modal */}
        {pitchModal && (
          <div className="fixed inset-0 z-[9950] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
            <form
              onSubmit={handleSendPitch}
              className="max-w-lg w-full rounded-3xl border border-white/15 bg-[#0B1020] p-6 sm:p-8 space-y-4 animate-fade-up"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-white">
                  Collaborate on {pitchModal.title}
                </h3>
                <button type="button" onClick={() => setPitchModal(null)} className="text-[#8995AA]">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="text-xs text-[#8995AA]">
                Introduce your skillset, share a link or past build, and let the project lead know how you would like to contribute.
              </p>
              <textarea
                required
                rows={4}
                value={pitchNote}
                onChange={(e) => setPitchNote(e.target.value)}
                placeholder="Hi! I'm a frontend developer & UI designer excited about peer skill exchange..."
                className="w-full rounded-2xl border border-white/15 bg-white/5 p-3.5 text-sm text-white placeholder-[#8995AA] focus:border-[#65D9FF] focus:outline-none"
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setPitchModal(null)}
                  className="rounded-full border border-white/15 px-4 py-2 text-xs text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#65D9FF] px-6 py-2 text-xs font-bold text-[#0B1020]"
                >
                  Send Collaboration Note
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}

function PartnershipsView({ onLogActivity }) {
  const [partnerType, setPartnerType] = useState('institution');
  const [formData, setFormData] = useState({ name: '', org: '', email: '', goal: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    onLogActivity(`Submitted ${partnerType === 'institution' ? 'Institutional' : 'Corporate'} Partnership Brief`, '+150 XP');
  };

  return (
    <main className="py-16 bg-[#0B1020] min-h-[85vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#65D9FF]">
            Strategic Ecosystem Alliances
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
            Co-build the future of youth talent.
          </h1>
          <p className="mt-3 text-base text-[#8995AA]">
            Whether you lead an academic institution or an industry organization, InteractUp creates structured, high-trust bridges with ambitious young builders.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Two Tracks */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl border border-[#65D9FF]/30 bg-[#172449]/40 p-7">
              <div className="flex items-center gap-3 mb-3">
                <Building2 className="h-6 w-6 text-[#65D9FF]" />
                <h2 className="font-display text-2xl font-bold text-white">
                  For Colleges & Educational Institutions
                </h2>
              </div>
              <p className="text-sm text-[#F5F7FC]/85 leading-relaxed">
                Launch an official InteractUp Campus Chapter, host practitioner-led Skill Sprints, and give students structured leadership, speaking, and startup-building opportunities alongside their degree.
              </p>
            </div>

            <div className="rounded-3xl border border-[#A78BFA]/30 bg-[#172449]/40 p-7">
              <div className="flex items-center gap-3 mb-3">
                <Briefcase className="h-6 w-6 text-[#A78BFA]" />
                <h2 className="font-display text-2xl font-bold text-white">
                  For Companies, Brands & Startups
                </h2>
              </div>
              <p className="text-sm text-[#F5F7FC]/85 leading-relaxed">
                Sponsor Corporate Innovation Challenges, pose authentic product or growth problem statements to student teams, and identify high-agency talent through demonstrated proof-of-work.
              </p>
            </div>
          </div>

          {/* Functional Partnership Enquiry Form */}
          <div className="lg:col-span-6 rounded-3xl border border-white/15 bg-[#111936] p-7 sm:p-9">
            <h3 className="font-display text-2xl font-bold text-white">
              Start a Partnership Conversation
            </h3>
            <p className="text-xs text-[#8995AA] mt-1 mb-6">
              Interactive preview form • Validates inputs and logs your inquiry in this session.
            </p>

            {submitted ? (
              <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-6 text-center space-y-3">
                <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto" />
                <h4 className="font-display text-xl font-bold text-white">
                  Partnership Brief Recorded (Demo Mode)
                </h4>
                <p className="text-xs text-[#F5F7FC]/80">
                  Thank you, <strong>{formData.name}</strong> from <strong>{formData.org}</strong>. In a live production deployment, this brief routes directly to the InteractUp Partnerships desk.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', org: '', email: '', goal: '' });
                  }}
                  className="rounded-full bg-[#65D9FF] px-5 py-2 text-xs font-bold text-[#0B1020]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPartnerType('institution')}
                    className={`rounded-xl py-2.5 text-xs font-bold border transition ${
                      partnerType === 'institution'
                        ? 'border-[#65D9FF] bg-[#65D9FF]/15 text-[#65D9FF]'
                        : 'border-white/10 text-[#8995AA]'
                    }`}
                  >
                    Institution / College
                  </button>
                  <button
                    type="button"
                    onClick={() => setPartnerType('company')}
                    className={`rounded-xl py-2.5 text-xs font-bold border transition ${
                      partnerType === 'company'
                        ? 'border-[#A78BFA] bg-[#A78BFA]/15 text-[#A78BFA]'
                        : 'border-white/10 text-[#8995AA]'
                    }`}
                  >
                    Company / Brand
                  </button>
                </div>

                <div>
                  <label className="block text-xs text-[#8995AA] mb-1">Your Name *</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Dr. Priya Sharma / Vikram Rao"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white focus:border-[#65D9FF] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#8995AA] mb-1">
                      {partnerType === 'institution' ? 'College / University *' : 'Company / Organization *'}
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.org}
                      onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                      placeholder="Organization Name"
                      className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white focus:border-[#65D9FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#8995AA] mb-1">Work Email *</label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@organization.edu"
                      className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white focus:border-[#65D9FF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#8995AA] mb-1">Collaboration Vision *</label>
                  <textarea
                    required
                    rows={3}
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                    placeholder="Tell us about the chapter, sprint, or innovation challenge you'd like to co-host..."
                    className="w-full rounded-xl border border-white/15 bg-white/5 p-3.5 text-sm text-white focus:border-[#65D9FF] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#65D9FF] py-3.5 text-sm font-bold text-[#0B1020] hover:bg-[#8be3ff] transition"
                >
                  Submit Partnership Brief
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function GrowthPassportView({ xpPoints, activityLog, savedOpps, appliedOpps, joinedInitiatives, onNavigate }) {
  const level = Math.floor(xpPoints / 250) + 1;

  return (
    <main className="py-16 bg-[#0B1020] min-h-[85vh]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-1 text-xs font-mono text-amber-300">
              Demo Session Passport • Live Interactive State
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
              Your Growth Passport
            </h1>
            <p className="text-sm text-[#8995AA] mt-1">
              Tracks your real-time exploration, Speaker Challenge runs, Opportunity DNA, and saved programs during this session.
            </p>
          </div>

          <div className="rounded-2xl border border-[#65D9FF]/40 bg-[#172449]/60 px-6 py-4 text-right">
            <span className="text-xs font-mono text-[#65D9FF] block">EXPLORER LEVEL {level}</span>
            <span className="font-display text-3xl font-bold text-white">{xpPoints} XP</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="rounded-2xl border border-white/10 bg-[#111936] p-6">
            <span className="text-xs font-mono text-[#8995AA]">ACTIVE INITIATIVES</span>
            <p className="font-display text-3xl font-bold text-[#65D9FF] mt-1">{joinedInitiatives.length}</p>
            <p className="text-xs text-[#8995AA] mt-2">Initiatives bookmarked or joined</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#111936] p-6">
            <span className="text-xs font-mono text-[#8995AA]">SAVED OPPORTUNITIES</span>
            <p className="font-display text-3xl font-bold text-[#A78BFA] mt-1">{savedOpps.length}</p>
            <p className="text-xs text-[#8995AA] mt-2">{appliedOpps.length} preview applications submitted</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#111936] p-6">
            <span className="text-xs font-mono text-[#8995AA]">MILESTONE ACTIONS</span>
            <p className="font-display text-3xl font-bold text-emerald-400 mt-1">{activityLog.length}</p>
            <p className="text-xs text-[#8995AA] mt-2">Logged in current browser session</p>
          </div>
        </div>

        {/* Live Session Activity Feed */}
        <div className="rounded-3xl border border-white/10 bg-[#111936]/70 p-6 sm:p-8">
          <h3 className="font-display text-xl font-bold text-white mb-5">
            Live Session Activity Ledger
          </h3>
          <div className="space-y-3">
            {activityLog.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0B1020]/70 px-4 py-3.5"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="h-4 w-4 text-[#65D9FF]" />
                  <span className="text-sm text-white">{item.title}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-[#65D9FF]/15 px-2.5 py-0.5 text-xs font-mono text-[#65D9FF]">
                    {item.badge}
                  </span>
                  <span className="text-xs text-[#8995AA] hidden sm:inline">{item.time}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('opportunities')}
              className="rounded-full bg-[#65D9FF] px-5 py-2.5 text-xs font-bold text-[#0B1020]"
            >
              Browse More Opportunities
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-white"
            >
              Try 30s Speaker Challenge
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

function AboutAndJoinView({ initialTab, onLogActivity, onNavigate }) {
  const [role, setRole] = useState('Student / Learner');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('Campus Chapters');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e) => {
    e.preventDefault();
    setJoined(true);
    onLogActivity(`Completed InteractUp Ecosystem Onboarding (${role})`, '+250 XP');
  };

  return (
    <main className="py-16 bg-[#0B1020] min-h-[85vh]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#65D9FF]">
              {initialTab === 'join' ? 'Join the Ecosystem' : 'About InteractUp'}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              A World of People. A Universe of Possibilities.
            </h1>
            <p className="text-base text-[#F5F7FC]/85 leading-relaxed">
              InteractUp exists to unlock human potential through meaningful connection, experiential learning, and collaborative action. We bring together students, colleges, companies, and creators into one living ecosystem.
            </p>

            <div className="space-y-4 pt-2">
              {[
                {
                  q: 'Who can join InteractUp?',
                  a: 'Students across any academic discipline, young professionals, campus student leaders, educators, startups, and corporate partners.'
                },
                {
                  q: 'How do Campus Chapters work?',
                  a: 'Student teams partner with InteractUp to establish a local chapter at their institution, hosting skill sprints, speaker arenas, and peer circles.'
                },
                {
                  q: 'Is this platform free for students?',
                  a: 'Yes—core community circles, campus chapter participation, and open challenges are built to be accessible to ambitious learners.'
                }
              ].map((faq, idx) => (
                <div key={idx} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <h3 className="font-display text-base font-bold text-white">{faq.q}</h3>
                  <p className="text-xs sm:text-sm text-[#8995AA] mt-1.5">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-3xl border border-white/15 bg-[#111936] p-7 sm:p-10 shadow-2xl">
            <h2 className="font-display text-2xl font-bold text-white">
              Create Your InteractUp Entry Pass
            </h2>
            <p className="text-xs text-[#8995AA] mt-1 mb-6">
              Interactive onboarding flow • Syncs immediately with your session Growth Passport.
            </p>

            {joined ? (
              <div className="rounded-2xl border border-[#65D9FF]/40 bg-[#65D9FF]/10 p-6 text-center space-y-4">
                <Sparkles className="h-10 w-10 text-[#65D9FF] mx-auto" />
                <h3 className="font-display text-2xl font-bold text-white">
                  Welcome to the Universe, {name}!
                </h3>
                <p className="text-xs text-[#F5F7FC]/85">
                  Your <strong>{role}</strong> profile focused on <strong>{interest}</strong> has been activated in your session Growth Passport.
                </p>
                <div className="flex justify-center gap-3 pt-2">
                  <button
                    onClick={() => onNavigate('dashboard')}
                    className="rounded-full bg-[#65D9FF] px-6 py-2.5 text-xs font-bold text-[#0B1020]"
                  >
                    Open Growth Passport
                  </button>
                  <button
                    onClick={() => onNavigate('explore')}
                    className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    Explore 3D Universe
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleJoin} className="space-y-4">
                <div>
                  <label className="block text-xs text-[#8995AA] mb-1.5">I am joining as a *</label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {['Student / Learner', 'Campus Leader', 'Creator / Founder', 'Partner / Mentor'].map((r) => (
                      <button
                        type="button"
                        key={r}
                        onClick={() => setRole(r)}
                        className={`rounded-xl border py-2.5 px-3 text-xs font-semibold text-left transition ${
                          role === r
                            ? 'border-[#65D9FF] bg-[#65D9FF]/15 text-[#65D9FF]'
                            : 'border-white/10 text-[#8995AA] hover:text-white'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#8995AA] mb-1">Full Name *</label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white focus:border-[#65D9FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#8995AA] mb-1">Email Address *</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white focus:border-[#65D9FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#8995AA] mb-1">Primary Initiative Interest</label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0B1020] px-4 py-2.5 text-sm text-white focus:border-[#65D9FF] focus:outline-none"
                  >
                    {INITIATIVES.map((init) => (
                      <option key={init.slug} value={init.title}>
                        {init.title}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#65D9FF] py-3.5 text-sm font-bold text-[#0B1020] hover:bg-[#8de4ff] transition mt-2"
                >
                  Activate Growth Passport (+250 XP)
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
