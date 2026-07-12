import { useEffect, useMemo, useRef, useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Section from './components/Section';
import PhotoDisplay from './components/PhotoDisplay';
import Sakura from './components/Sakura';
import JapaneseLandscape from './components/JapaneseLandscape';
import ResumeViewer from './components/ResumeViewer';

const sectionOrder = [
  'hero',
  'about',
  'experience',
  'education',
  'projects',
  'achievements',
  'patents',
  'funded-projects',
  'skills',
  'certifications',
  'contact',
];

const content = {
  name: 'J Prahaladhan',
  role: 'Software Engineer & AI/ML Developer',
  location: 'Chennai, India',
  tagline: 'Building intelligent systems at the intersection of AI, embedded edge computing, and full-stack development. Passionate about healthcare tech, biodiversity monitoring, and real-world impact.',
  currentPosts: [
    'IEEE SSIT Student Branch Chapter – Chair',
    'IEEE Student Branch – Vice Chair (2025–26)',
    'IEEE Eta Kappa Nu (HKN) Nu Eta Chapter – Vice-President',
    'IEEE Industrial Electronics Society (IES) – Student Guide',
    'Swara Syndicate – Founder & Operations Manager',
  ],
  experience: [
    {
      title: 'Research Intern',
      org: 'Asia Pacific University of Technology & Innovation',
      period: '2025',
      points: [
        'Developed an object detection system using Deep Learning and OpenCV to identify and classify recyclable materials (glass, plastic, metal).',
        'Worked under Assoc. Prof. Ts. Dr. Sathish Kumar Selvaperumal.',
        'Skills: Python, OpenCV, TensorFlow, Image Processing, Model Deployment.',
      ],
    },
  ],
  education: [
    {
      title: 'B.E. Computer Science and Engineering',
      org: 'Sri Sairam Engineering College, West Tambaram',
      period: '2023 – 2027',
      points: ['CGPA: 7.93', 'Specializing in AI/ML, Edge Computing, and Full-Stack Development.'],
    },
    {
      title: 'Higher Secondary (HSC)',
      org: 'Vels Vidyashram CBSE School, Pallavaram',
      period: '2022 – 2023',
      points: ['75%'],
    },
  ],
  projects: [
    {
      title: 'HeartWise – Smart ECG-based Heart Health Monitoring System',
      org: 'Hardware + AI/ML + App Integration',
      period: 'Python, TensorFlow / Scikit-learn, Arduino / ESP32, Flutter, Firebase',
      points: [
        'Developed real-time ECG signal analysis system using ML to detect irregular heart patterns.',
        'Integrated sensors with mobile app for visualization and abnormality alerts.',
      ],
    },
    {
      title: 'Glaucoma Diagnosis System with Knowledge Distillation from EfficientNet to MobileNet for Mobile Deployment',
      org: 'AI-based Medical Imaging',
      period: 'Python, TensorFlow / Keras, OpenCV, EfficientNet, MobileNet, Flutter',
      points: [
        'Created AI glaucoma detection model using fundus images.',
        'Implemented knowledge distillation from EfficientNet to MobileNet for lightweight mobile inference.',
        'Published Patent.',
      ],
    },
    {
      title: 'BioCount Edge – Edge AI Biodiversity Counter',
      org: 'Embedded Edge AI + Cloud Analytics',
      period: 'Raspberry Pi 5, Coral TPU, YOLOv8, Python, TensorFlow Lite, MQTT, React',
      points: [
        'Built real-time plankton detection and counting system with 92.5% accuracy.',
        'Included cloud dashboard and anomaly detection.',
        'Published Patent.',
      ],
    },
    {
      title: 'Mediscan AI – Universal Multi-Disease Detection Platform',
      org: 'Full-Stack AI Web Application',
      period: 'Python, Flask, TensorFlow, PyTorch, OpenCV, HTML5, CSS3, JavaScript, ReportLab, Bootstrap',
      points: [
        'Developed AI-driven medical imaging web app for detecting breast cancer, brain tumors, retinal disorders, and COVID-19.',
        'Implemented two integrated modules with custom-trained Deep Learning models.',
        'Automated PDF report generation with responsive medical-themed UI.',
      ],
    },
    {
      title: 'VOLT & VISION – From Voltage to Virtual Intelligence',
      org: 'IEEE TryEngineering STEM Grant Project',
      period: 'Grant-funded Concept',
      points: [
        'Featured as a TryEngineering STEM Grant 2026 funded project.',
        'Explores an embedded and intelligent system pipeline for applied student innovation.',
      ],
    },
  ],
  achievements: [
    {
      title: 'Best IEEE Student Volunteer 2025',
      org: 'IEEE Recognition',
      period: '2025',
      points: ['Recognized for outstanding leadership, volunteering, and IEEE impact.'],
    },
    {
      title: 'Best Ambassador – IEEE CSIS 2025',
      org: 'IEEE CSIS Bangalore',
      period: '2025',
      points: ['Recognized at IEEE CSIS Bangalore for leadership and outreach.'],
    },
    {
      title: 'Events Hosted/Coordinated',
      org: 'IEEE & NSS',
      period: '2023 – Present',
      points: ['Successfully coordinated and hosted 46+ events, including 26 IEEE programs, 16 NSS initiatives, and 4 National-Level Events.'],
    },
  ],
  patents: [
    {
      title: 'BioCount Edge – Edge AI Biodiversity Counter',
      org: 'Patent Application',
      period: '2025',
      points: [
        'Engineered an autonomous, real-time marine biodiversity tracking system with 92.5% detection accuracy.',
        'Deployed lightweight deep learning models on highly constrained embedded Edge AI hardware.',
        'Built a full-stack cloud data visualization dashboard featuring predictive anomaly detection.',
      ],
    },
    {
      title: 'Glaucoma Diagnosis System with Knowledge Distillation',
      org: 'Knowledge Distillation Approach',
      period: '2024',
      points: [
        'Created AI glaucoma detection model using fundus images.',
        'Implemented knowledge distillation from EfficientNet to MobileNet for lightweight mobile inference.',
      ],
    },
    {
      title: 'CortiSync – A Wearable Multi-Modal System',
      org: 'Real-Time Cortisol Sensing and Predictive Stress Recovery Estimation',
      period: '2025',
      points: ['Wearable multi-modal concept for real-time sensing and predictive recovery estimation.'],
    },
    {
      title: 'HeartWise – AI and IoT Enabled Heart Health Monitoring System',
      org: 'Patent Application',
      period: '2025',
      points: ['AI and IoT enabled heart health monitoring system for real-time ECG insights and alerts.'],
    },
  ],
  fundedProjects: [
    {
      title: 'Blue Track – IEEE TECH4GOOD',
      org: 'IoT-Enabled Water Management System',
      period: 'USD 6,508',
      points: ['Funded for an IoT-based water management solution.'],
    },
    {
      title: 'IEEE TryEngineering STEM Grant Program 2026',
      org: 'VOLT & VISION – From Voltage to Virtual Intelligence',
      period: 'USD 816',
      points: ['Received grant support for student innovation and prototyping.'],
    },
    {
      title: 'IEEE Industrial Electronics Society (IES) Funding',
      org: 'Proposal Preparation Support',
      period: 'USD 1,000',
      points: ['Supported proposal preparation and successful funding acquisition.'],
    },
    {
      title: 'IEEE SSIT Chapter Funding',
      org: 'Student Technical Activities',
      period: 'USD 300',
      points: ['Secured chapter funding to support student technical activities.'],
    },
  ],
  leadership: [
    {
      title: 'IEEE SSIT Student Branch Chapter',
      org: 'Chair',
      period: '2025 – Present',
      points: ['Leading chapter operations, technical events, and member engagement initiatives.'],
    },
    {
      title: 'IEEE Student Branch – Sri Sairam Engineering College',
      org: 'Vice Chair',
      period: '2025 – 26',
      points: ['Coordinating branch operations, flagship events, and IEEE society activities.'],
    },
    {
      title: 'IEEE Eta Kappa Nu (HKN) – Nu Eta Chapter',
      org: 'Vice-President',
      period: '2025',
      points: ['Supporting chapter administration and documentation for IEEE HKN activities.'],
    },
    {
      title: 'IEEE Industrial Electronics Society (IES)',
      org: 'Student Guide',
      period: '2025',
      points: ['Mentoring members and supporting IEEE IES workshops and technical events.'],
    },
    {
      title: 'TEDx Sri Sairam Engineering College 2026',
      org: 'Core Team – Program & Hospitality',
      period: '2026',
      points: ['Coordinated program scheduling, media activities, and guest hospitality for TEDx 2026.'],
    },
    {
      title: 'SAIRAM 17in7 Initiative',
      org: 'Lead Coordinator',
      period: '2025',
      points: ['Led the institute-wide 17in7 initiative for 3500+ students, integrating SDGs with the 7 Habits framework.'],
    },
    {
      title: 'SCOUTS for SDG',
      org: 'Lead Coordinator',
      period: '2025',
      points: ['Led an SDG leadership initiative for 3600+ first-year students through a structured learning and outreach program.'],
    },
  ],
  initiatives: [
    {
      title: 'Swara Syndicate',
      org: 'Founder & Operations Manager',
      period: 'Creative & Social Initiative',
      points: [
        'Founded and manage a music collective organizing cultural performances, collaborations, and community initiatives.',
        'Partnered with external organizations to execute social and cultural events.',
      ],
    }
  ],
  skills: [
    {
      title: 'AI / ML & Deep Learning',
      org: 'Intelligence & Vision',
      period: 'Expert',
      points: [
        'Python, TensorFlow, PyTorch, Scikit-learn, Keras',
        'OpenCV, YOLOv8, TensorFlow Lite, YOLO',
        'Knowledge Distillation, Model Optimization, Image Processing',
        'ECG Analysis, Medical Imaging, Object Detection',
      ],
    },
    {
      title: 'Web Development',
      org: 'Full-Stack Architecture',
      period: 'Expert',
      points: [
        'HTML5, CSS3, JavaScript (ES6+), Tailwind CSS',
        'React.js, Node.js, Express.js',
        'MongoDB, Firebase, Database Design',
        'Responsive Design, Web Performance Optimization',
      ],
    },
    {
      title: 'Mobile & Embedded Development',
      org: 'Cross-Platform & IoT',
      period: 'Intermediate',
      points: [
        'Flutter, Dart, Android Studio',
        'Firebase (Firestore, Auth, Cloud Storage)',
        'Arduino, ESP32, Raspberry Pi 5, Coral TPU',
        'Embedded Systems, Edge Computing, MQTT',
      ],
    },
    {
      title: 'Cloud, DevOps & Tools',
      org: 'Infrastructure & Productivity',
      period: 'Intermediate',
      points: [
        'Firebase Hosting, Cloud Services',
        'Git/GitHub, Version Control, CI/CD',
        'Jupyter Notebook, VS Code, PyCharm',
        'nGrok, Linux, Command Line Tools',
      ],
    },
  ],
  certifications: [
    {
      title: 'IEEE Eta Kappa Nu (HKN) Member',
      org: 'IEEE Honor Society - Nu Eta Chapter',
      period: '2024 – Present',
      points: [
        'Merit-Based Selection through faculty-led, invitation-only process.',
        'Recognition of academic excellence and technical competence.',
        'Treasurer of the chapter overseeing financial operations.',
      ],
    },
    {
      title: 'IEEE Student Member',
      org: 'IEEE - Sri Sairam Engineering College',
      period: '2023 – Present',
      points: [
        'Active participation in IEEE events and technical sessions.',
        'Leadership roles across multiple IEEE societies and initiatives.',
      ],
    },
  ],
  contact: {
    email: 'drummerprahal@gmail.com',
    phone: '+919363320330',
    location: 'Chennai, India',
    linkedin: 'linkedin.com/in/prahal4real',
    portfolio: 'Your Portfolio',
  },
};

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [easterEggCount, setEasterEggCount] = useState(0); // Add blood moon tracking
  const [transitionMode, setTransitionMode] = useState(null);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [splashWord, setSplashWord] = useState('');
  const scrollerRef = useRef(null);
  const [splashData, setSplashData] = useState({ word: '', meaning: '' });
  const splashConcepts = [
    { word: 'ZEN', meaning: 'Meditative focus and absolute presence' },
    { word: 'IKIGAI', meaning: 'The profound reason to get up in the morning' },
    { word: 'KAIZEN', meaning: 'Continuous, endless pursuit of perfection' },
    { word: 'BUSHIDO', meaning: 'The uncompromising way of the warrior' },
    { word: 'KINTSUGI', meaning: 'Finding beauty and strength in brokenness' },
    { word: 'WABI-SABI', meaning: 'Embracing the imperfect, transient, and incomplete' },
    { word: 'YUGEN', meaning: 'A profound, mysterious sense of the beauty of the universe' }
  ];

  // Splash screen timeout removed for manual entry

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    setSplashData(splashConcepts[Math.floor(Math.random() * splashConcepts.length)]);
  }, []);

  useEffect(() => {
    const onSelectionChange = () => {
      const selected = String(window.getSelection() || '').trim();
      if (selected.length > 0) {
        document.body.classList.remove('selection-pulse');
        requestAnimationFrame(() => document.body.classList.add('selection-pulse'));
        setTimeout(() => document.body.classList.remove('selection-pulse'), 450);
      }
    };

    document.addEventListener('selectionchange', onSelectionChange);
    return () => document.removeEventListener('selectionchange', onSelectionChange);
  }, []);

  // Global Mouse Tracking for Interactive Background & Parallax
  useEffect(() => {
    let rafId;
    const handleMouseMove = (e) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;

        const docStyle = document.documentElement.style;
        docStyle.setProperty('--mouse-x', `${x}%`);
        docStyle.setProperty('--mouse-y', `${y}%`);
        docStyle.setProperty('--mouse-x-px', `${e.clientX}px`);
        docStyle.setProperty('--mouse-y-px', `${e.clientY}px`);

        // Background parallax displacement (-50 to 50 -> -2.5% to 2.5%)
        docStyle.setProperty('--bg-displ-x', `${-(x - 50) * 0.05}%`);
        docStyle.setProperty('--bg-displ-y', `${-(y - 50) * 0.05}%`);
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.6, // Fire when section is 60% visible (perfect for snap scroll)
        root: scrollerRef.current
      }
    );

    const panels = document.querySelectorAll('.panel');
    panels.forEach((panel) => observer.observe(panel));

    const onScroll = () => {
      const max = root.scrollHeight - root.clientHeight;
      const value = max > 0 ? root.scrollTop / max : 0;
      setScrollProgress(value);
    };

    root.addEventListener('scroll', onScroll);
    onScroll();

    return () => {
      observer.disconnect();
      root.removeEventListener('scroll', onScroll);
    };
  }, []);

  const toggleTheme = () => {
    setTransitionMode(theme === 'light' ? 'to-dark' : 'to-light');
    setTimeout(() => {
      setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    }, 600); // Wait for transition animation to wipe the screen
    setTimeout(() => {
      setTransitionMode(null);
    }, 1200);
  };

  return (
    <>
      {showSplash && (
        <div className={`splash-screen ${!showSplash ? 'fading' : ''}`}>
          <div className="splash-kanji" aria-hidden="true">覚醒</div>
          <div className="splash-logo" style={{ fontFamily: 'var(--font-display)', fontSize: '100px', letterSpacing: '4px', marginBottom: '8px', color: 'var(--accent)' }}>
            {splashData.word}
          </div>
          <div style={{ fontFamily: 'var(--font-content)', fontSize: '20px', color: 'var(--accent)', opacity: 0.8, letterSpacing: '2px', fontStyle: 'italic', marginBottom: '32px' }}>
            {splashData.meaning}
          </div>
          <button
            className="enter-button"
            onClick={() => {
              setShowSplash(false);
            }}
          >
            Enter 進入
          </button>
        </div>
      )}

      {transitionMode && (
        <div className={`screen-transition ${transitionMode}`}></div>
      )}

      <div className="app-shell">
        <div className="grid-overlay"></div>
        {/* Apple-style interactive ambient glow */}
        <div className="interactive-glow"></div>
        {/* Hardware-Accelerated Particle Layer */}
        <Sakura />
        {/* Mount Fuji & Temple Monochrome Watermark Layer */}
        <JapaneseLandscape />
        {/* Massive Artistic Live Background Profile Photo */}
        <div className="cinematic-bg-photo"></div>

        <Header 
          theme={theme} 
          onThemeToggle={toggleTheme}
          onResumeOpen={() => setResumeOpen(true)}
        />

        <Sidebar
          activeSection={activeSection}
          theme={theme}
          onResumeOpen={() => setResumeOpen(true)}
        />

        <main className="snap-layout" ref={scrollerRef}>
          <Hero
            id="hero"
            name={content.name}
            sectionId="hero"
          />
          <About
            id="about"
            role={content.role}
            location={content.location}
            tagline={content.tagline}
            currentPosts={content.currentPosts}
            sectionId="about"
          />

          <Section id="experience" title="Current Roles & Experience" kanji="経験" items={content.experience} sectionId="experience" />
          <Section id="education" title="Education" kanji="教育" items={content.education} sectionId="education" />
          <Section id="projects" title="Projects" kanji="創作" items={content.projects} sectionId="projects" />
          <Section id="achievements" title="Achievements" kanji="成果" items={content.achievements} sectionId="achievements" />
          <Section id="patents" title="Patents" kanji="特許" items={content.patents} sectionId="patents" />
          <Section id="funded-projects" title="Funded Projects" kanji="資金" items={content.fundedProjects} sectionId="funded-projects" />
          <Section id="skills" title="Skills" kanji="技能" items={content.skills} sectionId="skills" />
          <Section id="certifications" title="Certifications" kanji="証明" items={content.certifications} sectionId="certifications" />

          <section className="panel contact" data-id="contact" id="contact">
            <div className="kanji-watermark" aria-hidden="true">連絡</div>
            <PhotoDisplay sectionId="contact" />
            <div className="content-area">
              <div className="section-header">
                <h2>Contact</h2>
                <p className="section-subtitle">Let's build something meaningful together.</p>
              </div>
              <div className="contact-grid">
                <div className="contact-item" style={{ animation: 'fadeSlideIn 0.8s ease 0.2s forwards', opacity: 0 }}>
                  <span className="contact-label">Email</span>
                  <a href="mailto:drummerprahal@gmail.com">drummerprahal@gmail.com</a>
                </div>
                <div className="contact-item" style={{ animation: 'fadeSlideIn 0.8s ease 0.35s forwards', opacity: 0 }}>
                  <span className="contact-label">LinkedIn</span>
                  <a href="https://linkedin.com/in/prahal4real" target="_blank" rel="noopener noreferrer">prahal4real</a>
                </div>
                <div className="contact-item" style={{ animation: 'fadeSlideIn 0.8s ease 0.5s forwards', opacity: 0 }}>
                  <span className="contact-label">GitHub</span>
                  <a href="https://github.com/prahaladhan" target="_blank" rel="noopener noreferrer">prahaladhan</a>
                </div>
                <div className="contact-item" style={{ animation: 'fadeSlideIn 0.8s ease 0.65s forwards', opacity: 0 }}>
                  <span className="contact-label">Phone</span>
                  <a href="tel:+919363320330">+91 93633 20330</a>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>



      {resumeOpen && (
        <ResumeViewer 
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
          resumeData={content}
        />
      )}
    </>
  );
}
