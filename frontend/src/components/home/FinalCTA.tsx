import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './FinalCTA.css';
import logoLight from '../../assets/logo1.webp';
import cloudCardBg from '../../assets/cloud solutions/server.webp';

const EXPLORE_CARDS = [
  {
    title: 'Cloud Solutions',
    desc: 'Scalable Azure & AWS infrastructure built for enterprise uptime.',
    cta: 'Explore Cloud Solutions',
    href: '/cloud-solutions',
    variant: 'featured',
    bgImage: cloudCardBg,
  },
  {
    title: 'Cybersecurity',
    desc: 'Proactive 24/7 threat monitoring, identity, and endpoint protection.',
    cta: 'Explore Security',
    href: '/solutions/cybersecurity',
    variant: 'light',
  },
  {
    title: 'Enterprise IT Services',
    desc: 'Managed infrastructure, digital workplace, hardware, and IT support.',
    cta: 'Explore Enterprise IT',
    href: '/solutions/enterprise-it',
    variant: 'light',
  },
  {
    title: 'Careers at Sentr AI',
    mobileTitle: 'Careers',
    desc: 'Join engineers building practical AI, IoT, and security products.',
    cta: 'Explore Careers',
    href: '/company/careers',
    variant: 'light',
  },
  {
    title: 'About Sentr AI',
    desc: 'Our mission, vision, technology alliances, and client stories.',
    cta: 'About Us',
    href: '/company/about',
    variant: 'navy',
  },
] as const;

export const FinalCTA: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.fade-in-up').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="final-cta section-y"
      ref={sectionRef}
      aria-labelledby="final-cta-heading"
    >
      <div className="container final-cta__container">
        <div className="final-cta__split">
          {/* Left: Clean Editorial Explore Grid */}
          <div className="final-cta__bento-col" aria-label="Explore More from Sentr AI">
            <div className="fc-bento">
              {EXPLORE_CARDS.map((item) => (
                <Link
                  key={item.title}
                  to={item.href}
                  className={`fc-card fc-card--${item.variant}`}
                >
                  {'bgImage' in item && item.bgImage && (
                    <span
                      className="fc-card__bg"
                      style={{ backgroundImage: `url(${item.bgImage})` }}
                      aria-hidden="true"
                    />
                  )}
                  <div className="fc-card__body">
                    <h3 className="fc-card__title">
                      {'mobileTitle' in item && item.mobileTitle ? (
                        <>
                          <span className="final-cta__title-desktop">{item.title}</span>
                          <span className="final-cta__title-mobile">{item.mobileTitle}</span>
                        </>
                      ) : (
                        item.title
                      )}
                    </h3>
                  </div>
                  <span className="fc-card__cta">
                    <span>{item.cta}</span>
                    <span className="fc-card__cta-arrow" aria-hidden="true">&rarr;</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Final CTA Card */}
          <div className="final-cta__wrapper">
            <img src={logoLight} alt="Sentr AI" className="final-cta__logo" />

            <div className="final-cta__content">
              <h2 id="final-cta-heading" className="final-cta__heading">
                Bring Intelligent Visibility to Your Operations
              </h2>
              <p className="final-cta__sub">
                Explore how Sentr AI can help your organization with intelligent monitoring, enterprise technology, cybersecurity, cloud, and managed services.
              </p>

              <div className="final-cta__actions">
                <Link to="/products/aindri#demo" className="final-cta__btn-primary">
                  Request an Aindri Demo
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="M12 5l7 7-7 7"></path></svg>
                </Link>
                <Link to="/company/contact" className="final-cta__btn-secondary">
                  Contact Sentr AI
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
