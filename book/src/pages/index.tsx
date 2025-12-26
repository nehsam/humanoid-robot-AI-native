import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  const [currentText, setCurrentText] = useState('');
  const fullText = 'Bridging the Digital Brain with the Physical Body';
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setCurrentText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setCurrentText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className={styles.heroBackground}>
        <div className={styles.gridLines}></div>
        <div className={styles.floatingParticles}>
          {[...Array(30)].map((_, i) => (
            <div key={i} className={styles.particle} style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`
            }}></div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <div className={styles.badge}>
              <span className={styles.badgeDot}></span>
              AI-Native Textbook
            </div>
            
            <h1 className={styles.heroTitle}>
              <span className={styles.titleMain}>Physical AI</span>
              <span className={styles.titleGradient}> & Humanoid Robotics</span>
            </h1>
            
            <p className={styles.heroSubtitle}>
              {currentText}
              <span className={styles.cursor}>|</span>
            </p>

            {/* Stats moved here - before features */}
            <div className={styles.statsInline}>
              <div className={styles.statItem}>
                <div className={styles.statNumber}>13</div>
                <div className={styles.statLabel}>Weeks</div>
              </div>
              <div className={styles.statDivider}></div>
              <div className={styles.statItem}>
                <div className={styles.statNumber}>25+</div>
                <div className={styles.statLabel}>Chapters</div>
              </div>
              <div className={styles.statDivider}></div>
              <div className={styles.statItem}>
                <div className={styles.statNumber}>AI</div>
                <div className={styles.statLabel}>Powered</div>
              </div>
            </div>

            <div className={styles.features}>
              <div className={styles.feature}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2"/>
                  <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2"/>
                  <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <span>ROS 2 Mastery</span>
              </div>
              <div className={styles.feature}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <span>NVIDIA Isaac</span>
              </div>
              <div className={styles.feature}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" stroke="currentColor" strokeWidth="2"/>
                  <path d="M12 12H12.01" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <span>Gazebo Simulation</span>
              </div>
            </div>

            <div className={styles.heroButtons}>
              {/* FIXED: Changed from /book/docs/intro.md to /docs/intro */}
        <Link
  className={clsx('button button--primary button--lg', styles.primaryButton)}
  to="/docs/intro">
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
  Start Learning
</Link>

              
              <Link
                className={clsx('button button--secondary button--lg', styles.secondaryButton)}
                to="/login">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M15 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H15M10 17L15 12L10 7M15 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Sign In
              </Link>
              
              <Link
                className={clsx('button button--outline button--lg', styles.outlineButton)}
                to="/signup">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M20 8V14M23 11H17M12.5 7C12.5 8.933 10.933 10.5 9 10.5C7.067 10.5 5.5 8.933 5.5 7C5.5 5.067 7.067 3.5 9 3.5C10.933 3.5 12.5 5.067 12.5 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Sign Up
              </Link>
            </div>
          </div>

          <div className={styles.heroImage}>
            <div className={styles.robotContainer}>
              <div className={styles.robotGlow}></div>
              {/* Fixed image path - using require for static assets */}
              <img 
                src={require('@site/static/img/chatbot.png').default}
                alt="AI Robot Assistant" 
                className={styles.robotImage}
              />
              <div className={styles.robotRings}>
                <div className={styles.ring}></div>
                <div className={styles.ring}></div>
                <div className={styles.ring}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function FeatureCard({icon, title, description, link}) {
  return (
    <Link to={link} className={styles.featureCardLink}>
      <div className={styles.featureCard}>
        <div className={styles.featureIcon}>
          {icon}
        </div>
        <h3 className={styles.featureTitle}>{title}</h3>
        <p className={styles.featureDescription}>{description}</p>
      </div>
    </Link>
  );
}

function FeaturesSection() {
  const lang = (typeof window !== 'undefined' && localStorage.getItem('siteLang')) || 'en';

  const features = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" stroke="currentColor" strokeWidth="2"/>
          <circle cx="8" cy="12" r="2" fill="currentColor"/>
          <circle cx="16" cy="12" r="2" fill="currentColor"/>
        </svg>
      ),
      title: 'RAG-Powered Chatbot',
      urTitle: 'RAG طاقت والا چیٹ بوٹ',
      description: 'Ask questions about any chapter. AI assistant with context from the entire textbook.',
      urDescription: 'کسی بھی باب کے بارے میں سوال کریں۔ پورے نصاب کا تناظر دستیاب۔',
      link: '/docs/intro'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/>
          <path d="M6 21V19C6 17.3431 7.34315 16 9 16H15C16.6569 16 18 17.3431 18 19V21" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: 'Personalized Learning',
      urTitle: 'ذاتی طور پر ترتیب دیا ہوا مطالعہ',
      description: 'Content adapts to your background and experience level. Tailored examples for you.',
      urDescription: 'مواد آپ کے تجربے اور پس منظر کے مطابق ڈھلتا ہے۔ مخصوص مثالیں ملتی ہیں۔',
      link: '/docs/intro'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <path d="M5 8H13M9 4V8M9 8C9 12 7 16 4 19M13 8L17 12L21 8M17 12V20" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: 'Urdu Translation',
      urTitle: 'اردو ترجمہ',
      description: 'Switch between English and Urdu seamlessly. Learn in your preferred language.',
      urDescription: 'انگریزی اور اردو کے درمیان آسانی سے سوئچ کریں۔ اپنی پسند کی زبان میں سیکھیں۔',
      link: '/docs/intro'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2"/>
          <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2"/>
          <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: 'Hands-On Projects',
      urTitle: 'عملی منصوبے',
      description: 'Build real robots with ROS 2, Gazebo, and NVIDIA Isaac Platform.',
      urDescription: 'ROS 2، Gazebo، اور NVIDIA Isaac کے ساتھ حقیقی روبوٹ بنائیں۔',
      link: '/docs/intro'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: 'Cutting-Edge Tech',
      urTitle: 'جدید ٹیکنالوجی',
      description: 'Learn the latest in Physical AI: VLA models, GPT integration, and more.',
      urDescription: 'Physical AI کی جدید ٹیکنالوجی، VLA ماڈلز، GPT انٹیگریشن وغیرہ۔',
      link: '/docs/intro'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: 'Self-Paced',
      urTitle: 'اپنی رفتار سے سیکھیں',
      description: '13 weeks of structured content. Learn at your own speed with progress tracking.',
      urDescription: '13 ہفتوں کا ترتیب شدہ مواد۔ اپنی رفتار سے سیکھیں۔',
      link: '/docs/intro'
    }
  ];

  return (
    <section className={styles.featuresSection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            Why This Course?
          </h2>
          <p className={styles.sectionSubtitle}>
            Everything you need to master Physical AI and Humanoid Robotics
          </p>
        </div>
        
        <div className={styles.featuresGrid}>
          {features.map((feature, idx) => (
            <FeatureCard
              key={idx}
              {...feature}
              title={lang === 'ur' ? (feature.urTitle || feature.title) : feature.title}
              description={lang === 'ur' ? (feature.urDescription || feature.description) : feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CoursePathSection() {
  const timelineItems = [
    {
      marker: '1',
      title: 'Foundations',
      urTitle: 'بنیادی اصول',
      description: 'Physical AI concepts, embodied intelligence, sensor systems',
      urDescription: 'Physical AI کے تصورات، embodied intelligence، سینسر سسٹمز',
      link: '/docs/intro'
    },
    {
      marker: '2',
      title: 'ROS 2 Mastery',
      urTitle: 'ROS 2 مہارت',
      description: 'Robot Operating System, nodes, topics, services',
      urDescription: 'روبوٹ آپریٹنگ سسٹم، nodes، topics، services',
      link: '/docs/module-1-ros2/chapter-1-intro-to-physical-ai'
    },
    {
      marker: '3',
      title: 'Simulation',
      urTitle: 'سمولیشن',
      description: 'Gazebo, Unity, URDF, physics simulation',
      urDescription: 'Gazebo، Unity، URDF، فزکس سمولیشن',
      link: '/docs/module-2-digital-twin/chapter-6-simulation-intro'
    },
    {
      marker: '4',
      title: 'NVIDIA Isaac',
      urTitle: 'NVIDIA Isaac',
      description: 'AI perception, SLAM, reinforcement learning',
      urDescription: 'AI perception، SLAM، reinforcement learning',
      link: '/docs/module-3-isaac/chapter-11-isaac-platform-intro'
    },
    {
      marker: '5',
      title: 'Humanoid Development',
      urTitle: 'ہیومنائڈ ڈیولپمنٹ',
      description: 'Kinematics, locomotion, manipulation',
      urDescription: 'Kinematics، locomotion، manipulation',
      link: '/docs/module-4-vla/chapter-16-llms-and-robotics'
    },
    {
      marker: '🎓',
      title: 'Capstone Project',
      urTitle: 'کاپ اسٹون پروجیکٹ',
      description: 'Voice → Plan → Navigate → Manipulate',
      urDescription: 'صوت → منصوبہ → نیویگیٹ کریں → ہیرا پھیری کریں',
      link: '/docs/module-4-vla/chapter-20-capstone-project'
    }
  ];

  return (
    <section className={styles.pathSection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Your Learning Journey</h2>
          <p className={styles.sectionSubtitle}>From fundamentals to autonomous robots</p>
        </div>

        <div className={styles.timeline}>
          {(() => {
            const lang = (typeof window !== 'undefined' && localStorage.getItem('siteLang')) || 'en';
            return timelineItems.map((item, idx) => (
              <Link key={idx} to={item.link} className={styles.timelineItemLink}>
                <div className={styles.timelineItem}>
                  <div className={styles.timelineMarker}>{item.marker}</div>
                  <div className={styles.timelineContent}>
                    <h3>{lang === 'ur' ? (item.urTitle || item.title) : item.title}</h3>
                    <p>{lang === 'ur' ? (item.urDescription || item.description) : item.description}</p>
                  </div> 
                </div>
              </Link>
            ));                                                
          })()}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Build the Future?</h2>
          <p className={styles.ctaSubtitle}>
            Join thousands learning to create intelligent physical systems
          </p>
          <div className={styles.ctaButtons}>
            {/* Start Free Course -> tutorial intro */}
            <Link
              className={clsx('button button--primary button--lg', styles.ctaPrimary)}
              to="/docs/intro">
              Start Free Course
            </Link>
            <Link
              className={clsx('button button--secondary button--lg', styles.ctaSecondary)}
              to="/signup">
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="Physical AI & Humanoid Robotics"
      description="Master Physical AI, ROS 2, NVIDIA Isaac, and build autonomous humanoid robots. AI-native textbook with personalization and chatbot.">
      <HomepageHeader />
      <main>
        <FeaturesSection />
        <CoursePathSection />
        <CTASection />
      </main>
    </Layout>
  );
}