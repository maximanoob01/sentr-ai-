import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShinyButton } from '../ui/ShinyButton';
import './Navbar.css';
import logoImg from '../../assets/logo.webp';
import logoLightImg from '../../assets/logo1.webp';
import siliconImg from '../../assets/alliance logo/silicon.webp';
import lenovoImg from '../../assets/lenvo.webp';

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
  megaMenu?: boolean;
  columns?: {
    title: string;
    items: { label: string; href: string; description?: string; icon?: React.ReactNode }[];
  }[];
  sideCard?: {
    tag: string;
    title: React.ReactNode;
    description: string;
    buttonText: string;
    href: string;
    image?: string;
  };
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Solutions',
    href: '/solutions',
    megaMenu: true,
    columns: [
      {
        title: 'CORE OFFERINGS',
        items: [
          { label: 'Intelligent Monitoring', href: '/products/aindri', description: 'AI-powered industrial visibility' },
          { label: 'AI Solutions', href: '/solutions/ai', description: 'Machine learning & computer vision' }
        ]
      },
      {
        title: 'INFRASTRUCTURE',
        items: [
          { label: 'IoT & Industrial Tech', href: '/solutions/iot', description: 'Sensors, OPC & device connectivity' },
          { label: 'Cloud Infrastructure', href: '/cloud-solutions#services', description: 'Scalable cloud environments' }
        ]
      },
      {
        title: 'SECURITY & IT',
        items: [
          { label: 'Cybersecurity', href: '/solutions/cybersecurity', description: 'Enterprise threat protection' },
          { label: 'Enterprise IT Services', href: '/solutions/enterprise-it', description: 'Managed IT & digital workplace' }
        ]
      }
    ],
    sideCard: {
      tag: 'Hardware Solutions',
      title: <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}><img src={lenovoImg} alt="Lenovo" style={{ height: '1.2em' }} /> Hardware Solutions</span>,
      description: 'Enterprise hardware solutions powered by Lenovo, delivered and supported by Sentr AI.',
      buttonText: 'Explore Lenovo Solutions →',
      href: '/solutions'
    }
  },
  { label: 'Cloud Services', href: '/cloud-solutions' },
  {
    label: 'Products',
    href: '/products/aindri',
    megaMenu: true,
    columns: [
      {
        title: 'PRODUCTS',
        items: [
          { label: 'Aindri', href: '/products/aindri', description: 'Intelligent Monitoring System' }
        ]
      },
      {
        title: 'INNOVATION',
        items: [
          { label: 'Roadmap', href: '/products/roadmap', description: 'What we\'re building next' }
        ]
      }
    ],
    sideCard: {
      tag: 'Featured Product',
      title: 'Meet Aindri',
      description: 'The ultimate AI companion for your industrial plant operations.',
      buttonText: 'Request Demo',
      href: '/products/aindri#demo'
    }
  },
  {
    label: 'Industries',
    href: '/industries',
    megaMenu: true,
    columns: [
      {
        title: 'SECTORS',
        items: [
          { label: 'Manufacturing', href: '/industries/manufacturing', description: 'Factory & production monitoring' },
          { label: 'Industrial Operations', href: '/industries/industrial-operations', description: 'Plant-wide visibility' },
          { label: 'Logistics & Warehousing', href: '/industries/logistics-warehousing', description: 'Dispatch accuracy & dock visibility' },
          { label: 'Automotive', href: '/industries/automotive', description: 'Assembly traceability & line safety' }
        ]
      },
      {
        title: 'SERVICE SECTORS',
        items: [
          {
            label: 'Hospitality & Healthcare',
            href: '/industries/hospitality-healthcare',
            description: 'Guest experience & clinical operations'
          },
          {
            label: 'Pharmaceuticals',
            href: '/industries/pharmaceuticals',
            description: 'Packaging QA & batch serialization'
          }
        ]
      }
    ],
    sideCard: {
      tag: 'Industry Focus',
      title: 'Built for Heavy Industry',
      description: 'Learn how our solutions adapt to the unique challenges of manufacturing and continuous operations.',
      buttonText: 'View Case Studies',
      href: '/industries/manufacturing'
    }
  },
  {
    label: 'About Us',
    href: '/company/about',
    megaMenu: true,
    columns: [
      {
        title: 'COMPANY',
        items: [
          { label: 'About Us', description: 'Our mission and values', href: '/company/about' },
          { label: 'Careers', description: 'Join our team', href: '/company/careers' },
          {
            label: 'Blog',
            description: 'Insights, news and updates',
            href: '/blog',
            icon: (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                <line x1="9" y1="7" x2="15" y2="7"/>
                <line x1="9" y1="11" x2="15" y2="11"/>
                <line x1="9" y1="15" x2="12" y2="15"/>
              </svg>
            )
          }
        ]
      },
      {
        title: 'CUSTOMERS & PARTNERS',
        items: [
          { label: 'Partner Network', description: 'Find a partner or become a partner', href: '/company/partners' },
          { label: 'Customer Ambassadors', description: 'Become a SentrAI ambassador', href: '/company/contact' }
        ]
      },
      {
        title: 'CONNECT',
        items: [
          { label: 'Contact Us', description: 'Get in touch with an expert', href: '/company/contact' }
        ]
      }
    ],
    sideCard: {
      tag: 'FEATURED IN',
      title: 'SiliconIndia\nMAGAZINE',
      description: 'Top Company in Intelligent Monitoring System Solution — 2026',
      buttonText: '',
      href: '#',
      image: siliconImg
    }
  }
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [pinnedDropdown, setPinnedDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const dropdownTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeDropdownRef = useRef<string | null>(null);
  const pinnedDropdownRef = useRef<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const location = useLocation();

  const isItemActive = (item: NavItem) => {
    if (item.href === '/' && location.pathname !== '/') return false;
    if (location.pathname === item.href || location.pathname.startsWith(`${item.href}/`)) return true;
    if (item.children?.some(child => location.pathname === child.href || location.pathname.startsWith(`${child.href}/`))) return true;
    if (item.columns?.some(col => col.items.some(child => {
      const cleanHref = child.href.split('#')[0];
      return cleanHref && (location.pathname === cleanHref || location.pathname.startsWith(`${cleanHref}/`));
    }))) return true;
    return false;
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    activeDropdownRef.current = null;
    pinnedDropdownRef.current = null;
    setActiveDropdown(null);
    setPinnedDropdown(null);
  }, [location]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
        activeDropdownRef.current = null;
        pinnedDropdownRef.current = null;
        setActiveDropdown(null);
        setPinnedDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
        activeDropdownRef.current = null;
        pinnedDropdownRef.current = null;
        setActiveDropdown(null);
        setPinnedDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
      if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleMouseEnter = (label: string) => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
    if (pinnedDropdownRef.current !== label) {
      pinnedDropdownRef.current = null;
      setPinnedDropdown(null);
    }
    activeDropdownRef.current = label;
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
    dropdownTimer.current = setTimeout(() => {
      if (pinnedDropdownRef.current && activeDropdownRef.current === pinnedDropdownRef.current) {
        return;
      }
      activeDropdownRef.current = null;
      pinnedDropdownRef.current = null;
      setActiveDropdown(null);
      setPinnedDropdown(null);
    }, 120);
  };

  const handleDropdownClick = (label: string) => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
    if (pinnedDropdownRef.current === label) {
      pinnedDropdownRef.current = null;
      activeDropdownRef.current = null;
      setPinnedDropdown(null);
      setActiveDropdown(null);
    } else {
      pinnedDropdownRef.current = label;
      activeDropdownRef.current = label;
      setPinnedDropdown(label);
      setActiveDropdown(label);
    }
  };

  const isHomePage = location.pathname === '/';

  return (
    <>
      <nav ref={navRef} className={`navbar ${isHomePage ? 'navbar--home' : 'navbar--solid'} ${scrolled ? 'navbar--scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        <div className="navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo" aria-label="Sentr AI — Home">
            <img src={isHomePage && !scrolled ? logoLightImg : logoImg} alt="Sentr AI" className="navbar__logo-img" />
          </Link>

          {/* Desktop Nav */}
          <ul className="navbar__links" role="list">
            {navItems.map((item) => (
              <li
                key={item.label}
                className={`navbar__item ${item.children || item.megaMenu ? 'navbar__item--dropdown' : ''} ${item.megaMenu ? 'navbar__item--mega' : ''}`}
                onMouseEnter={() => (item.children || item.megaMenu) && handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                {item.children || item.megaMenu ? (
                  <>
                    <button
                      type="button"
                      className={`navbar__link ${isItemActive(item) ? 'navbar__link--active' : ''}`}
                      onClick={() => handleDropdownClick(item.label)}
                      aria-expanded={activeDropdown === item.label}
                      aria-haspopup="true"
                      data-pinned={pinnedDropdown === item.label ? 'true' : undefined}
                    >
                      {item.label}
                      <svg className="navbar__chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                    {activeDropdown === item.label && (
                      <div 
                        className={`navbar__dropdown ${item.megaMenu ? 'navbar__dropdown--mega' : ''}`} 
                        role="menu"
                        onMouseEnter={() => handleMouseEnter(item.label)}
                        onMouseLeave={handleMouseLeave}
                      >
                        {item.megaMenu ? (
                          <div className="navbar__mega-inner">
                            <div className="navbar__mega-columns">
                              {item.columns?.map((col) => {
                                const isWide = col.items.length >= 4;
                                return (
                                  <div
                                    key={col.title}
                                    className={`navbar__mega-col${isWide ? ' navbar__mega-col--wide' : ''}`}
                                  >
                                    <h4 className="navbar__mega-col-title">{col.title}</h4>
                                    <div className="navbar__mega-items">
                                      {col.items.map((child) => (
                                        <Link key={child.label} to={child.href} className="navbar__mega-item" role="menuitem">
                                          <span className="navbar__mega-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            {child.icon && <span className="navbar__mega-icon" style={{ opacity: 0.7, display: 'flex', alignItems: 'center' }}>{child.icon}</span>}
                                            {child.label}
                                          </span>
                                          {child.description && <span className="navbar__mega-desc">{child.description}</span>}
                                        </Link>
                                      ))}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                            {item.sideCard && (
                              <div className="navbar__mega-sidecard">
                                <span className="navbar__mega-sidecard-tag">{item.sideCard.tag}</span>
                                {item.sideCard.image && (
                                  <img src={item.sideCard.image} alt="SiliconIndia" className="navbar__mega-sidecard-img" style={{ width: '120px', margin: '1rem 0' }} />
                                )}
                                <h4 className="navbar__mega-sidecard-title" style={{ whiteSpace: 'pre-line' }}>{item.sideCard.title}</h4>
                                <p className="navbar__mega-sidecard-desc">{item.sideCard.description}</p>
                                {item.sideCard.buttonText && (
                                  <Link to={item.sideCard.href} className="navbar__mega-sidecard-btn">
                                    {item.sideCard.buttonText}
                                  </Link>
                                )}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="navbar__dropdown-inner">
                            {item.children?.map((child) => (
                              <Link
                                key={child.label}
                                to={child.href}
                                className={`navbar__dropdown-item ${child.label === 'Aindri' ? 'navbar__dropdown-item--featured' : ''}`}
                                role="menuitem"
                              >
                                <span className="navbar__dropdown-label">{child.label}</span>
                                {child.description && (
                                  <span className="navbar__dropdown-desc">{child.description}</span>
                                )}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.href}
                    className={`navbar__link ${isItemActive(item) ? 'navbar__link--active' : ''}`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="navbar__actions">
            <Link to="/company/contact" className="btn btn-secondary btn-sm">
              Contact
            </Link>
            <ShinyButton to="/products/aindri#demo" className="navbar__demo-btn">
              Request Demo
            </ShinyButton>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`navbar__hamburger ${mobileOpen ? 'navbar__hamburger--open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Toggle mobile menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu ${mobileOpen ? 'mobile-menu--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-menu__header">
          <Link to="/" className="navbar__logo" onClick={() => setMobileOpen(false)}>
            <img src={logoImg} alt="Sentr AI" className="navbar__logo-img" style={{ height: '32px', width: 'auto' }} />
          </Link>
          <button
            className="mobile-menu__close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close mobile menu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <nav className="mobile-menu__nav">
          {navItems.map((item) => (
            <div key={item.label} className="mobile-menu__section">
              {item.children || item.megaMenu ? (
                <>
                  <button
                    type="button"
                    className="mobile-menu__section-title"
                    aria-expanded={mobileExpanded === item.label}
                    aria-controls={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                  >
                    {item.label}
                    <svg
                      className={`mobile-menu__chevron ${mobileExpanded === item.label ? 'mobile-menu__chevron--open' : ''}`}
                      width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"
                    >
                      <path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  {mobileExpanded === item.label && (
                    <div id={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`} className="mobile-menu__children">
                      {item.megaMenu ? (
                        item.columns?.map((col) => (
                          <div key={col.title} style={{ marginBottom: '16px' }}>
                            <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', marginBottom: '8px' }}>{col.title}</div>
                            {col.items.map((child) => (
                              <Link key={child.label} to={child.href} className="mobile-menu__child-link" style={{ display: 'block' }}>
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        ))
                      ) : (
                        item.children?.map((child) => (
                          <Link key={child.label} to={child.href} className="mobile-menu__child-link">
                            {child.label}
                          </Link>
                        ))
                      )}
                    </div>
                  )}
                </>
              ) : (
                <Link to={item.href} className="mobile-menu__section-title">
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="mobile-menu__footer">
          <Link to="/products/aindri#demo" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
            Request a Demo
          </Link>
          <div className="mobile-menu__contact">
            <a href="tel:+918851847821">+91 8851847821</a>
            <a href="mailto:info@sentrai.in">info@sentrai.in</a>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-menu__overlay" onClick={() => setMobileOpen(false)} aria-hidden="true" />
      )}
    </>
  );
};
