import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../../pages/HospitalityHealthcarePage.css';
import './FinalCTA.css';
import logoLight from '../../assets/logo1.webp';
import ereImg from '../../assets/people/ere.png';
import ere1Img from '../../assets/people/ere1.png';
import cloudCardBg from '../../assets/cloud solutions/server.webp';

const EXPLORE_CARDS = [
  {
    tag: 'Cloud',
    title: 'Cloud Solutions',
    desc: 'Scalable Azure & AWS infrastructure built for enterprise uptime.',
    cta: 'Explore Cloud Solutions',
    href: '/cloud-solutions',
    variant: 'dark',
    image: ereImg,
    bgImage: cloudCardBg,
  },
  {
    tag: 'Security',
    title: 'Cybersecurity',
    desc: 'Proactive 24/7 threat monitoring, identity, and endpoint protection.',
    cta: 'Explore Security',
    href: '/solutions/cybersecurity',
    variant: 'light',
  },
  {
    tag: 'IT Services',
    title: 'Enterprise IT Services',
    desc: 'Managed infrastructure, digital workplace, hardware, and IT support.',
    cta: 'Explore Enterprise IT',
    href: '/solutions/enterprise-it',
    variant: 'light',
  },
  {
    tag: 'Team',
    title: 'Careers at Sentr AI',
    mobileTitle: 'Careers',
    desc: 'Join engineers building practical AI, IoT, and security products.',
    cta: 'Explore Careers',
    href: '/company/careers',
    variant: 'tint',
  },
  {
    tag: 'Company',
    title: 'About Sentr AI',
    desc: 'Our mission, vision, technology alliances, and client stories.',
    cta: 'About Us',
    href: '/company/about',
    variant: 'blue',
    image: ere1Img,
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
          {/* Left: Explore Sentr AI Bento Grid */}
          <div className="final-cta__bento-col" aria-label="Explore More from Sentr AI">
            <div className="hh-explore-bento hh-explore-bento--in final-cta__bento">
              {EXPLORE_CARDS.map((item, idx) => (
                <Link
                  key={item.title}
                  to={item.href}
                  className={`hh-explore-card hh-explore-card--${item.variant}`}
                  style={{ '--explore-idx': idx } as React.CSSProperties}
                >
                  {'bgImage' in item && item.bgImage && (
                    <span
                      className="final-cta__bento-bg"
                      style={{ backgroundImage: `url(${item.bgImage})` }}
                      aria-hidden="true"
                    />
                  )}
                  <div className="hh-explore-card__top">
                    <span className="hh-explore-card__tag">{item.tag}</span>
                    <span className="hh-explore-card__arrow" aria-hidden="true">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                  <div>
                    <h3 className="hh-explore-card__title">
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
                  <span className="hh-explore-card__cta">{item.cta} &rarr;</span>
                  {'image' in item && item.image && (
                    <img
                      src={item.image}
                      alt=""
                      aria-hidden="true"
                      className="hh-explore-card__corner-img"
                      loading="lazy"
                    />
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Final CTA Card */}
          <div className="final-cta__wrapper">
            <div className="final-cta__bg-accent" aria-hidden="true" />

            {/* Top-left corner logo */}
            <img src={logoLight} alt="Sentr AI" className="final-cta__corner-logo" />

            <div className="final-cta__content">
              <span className="final-cta__badge">Get Started</span>
              <h2 id="final-cta-heading" className="final-cta__heading">
                Bring Intelligent Visibility<br />to Your Operations
              </h2>
              <p className="final-cta__sub">
                Explore how Sentr AI can help your organization with intelligent monitoring, enterprise technology, cybersecurity, cloud, and managed services.
              </p>

              <div className="final-cta__actions">
                <Link to="/products/aindri#demo" className="final-cta__btn-primary">
                  Request an Aindri Demo
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="M12 5l7 7-7 7"></path></svg>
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
