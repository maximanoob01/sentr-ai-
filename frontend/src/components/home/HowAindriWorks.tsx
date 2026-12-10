import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './HowAindriWorks.css';
import workBg from '../../assets/work.webp';

const steps = [
  {
    title: 'Connect Your Systems',
    description: 'Bring your cameras, machines, sensors, testing equipment, and business systems together in one place.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
      </svg>
    ),
  },
  {
    title: 'Bring All the Information Together',
    description: 'Aindri collects information from your connected systems in real time and brings it together in one easy-to-understand view.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
      </svg>
    ),
  },
  {
    title: 'AI Understands What’s Happening',
    description: 'Aindri uses AI to understand what is happening across your operations and identify unusual activity, problems, or changes.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
        <rect x="9" y="9" width="6" height="6"></rect>
        <line x1="9" y1="1" x2="9" y2="4"></line>
        <line x1="15" y1="1" x2="15" y2="4"></line>
        <line x1="9" y1="20" x2="9" y2="23"></line>
        <line x1="15" y1="20" x2="15" y2="23"></line>
        <line x1="20" y1="9" x2="23" y2="9"></line>
        <line x1="20" y1="14" x2="23" y2="14"></line>
        <line x1="1" y1="9" x2="4" y2="9"></line>
        <line x1="1" y1="14" x2="4" y2="14"></line>
      </svg>
    ),
  },
  {
    title: 'See Everything in Real Time',
    description: 'Get a clear, live view of your production, machines, energy use, and quality so your team can quickly understand what’s happening.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
      </svg>
    ),
  },
];

export const HowAindriWorks: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (window.innerWidth <= 640 && gridRef.current) {
        const track = gridRef.current;
        const firstCard = track.firstElementChild as HTMLElement | null;
        const stepWidth = firstCard ? firstCard.offsetWidth + 12 : track.clientWidth;
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {
          track.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          track.scrollBy({ left: stepWidth, behavior: 'smooth' });
        }
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll('.fade-in-up');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="how-works" ref={sectionRef} id="how-it-works" style={{ backgroundImage: `url(${workBg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <div className="how-works__overlay"></div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="how-works__split">
          
          {/* Left Column */}
          <div className="how-works__content-col fade-in-up">
            <div className="how-works__decorator-bar"></div>
            <h2 className="how-works__title">
              From Data Sources to<br />
              Operational Action
            </h2>
            <p className="how-works__desc">
              Aindri creates a continuous intelligence loop — connecting your operations, analysing what matters and surfacing the insights your team needs to act.
            </p>
            <Link to="/products/aindri" className="how-works__btn">
              More Features
            </Link>
          </div>

          {/* Right Column: 2x2 Grid (Horizontal auto-slider on mobile) */}
          <div className="how-works__grid-col" ref={gridRef}>
            {steps.map((step, index) => {
              const isDark = index === 1; // Top-Right: Dark Navy card
              const isBlue = index === 2; // Bottom-Left: Deep Blue card
              const cardBgStyle = isDark 
                ? { backgroundColor: '#0C1322' } 
                : isBlue 
                ? { backgroundColor: '#004D99' } 
                : { backgroundColor: '#ffffff' };

              return (
                <div 
                  key={index} 
                  className={`how-works__card fade-in-up ${isDark ? 'how-works__card--dark' : ''} ${isBlue ? 'how-works__card--blue' : ''}`}
                  style={{ ...cardBgStyle, transitionDelay: `${index * 0.1}s` }}
                >
                  <div className="how-works__card-icon-wrapper">
                    {step.icon}
                  </div>
                  <h3 className="how-works__card-title">{step.title}</h3>
                  <p className="how-works__card-desc">{step.description}</p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export const HowIndriWorks = HowAindriWorks;

