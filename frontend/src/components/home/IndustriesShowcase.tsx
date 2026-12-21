import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './IndustriesShowcase.css';
import hospitality3d from '../../assets/industries/hospitality-3d.jpg';
import supplyChain3d from '../../assets/industries/supply-chain-3d.jpg';
import industrialOps3d from '../../assets/industries/industrial-ops-3d.jpg';

export const IndustriesShowcase: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="ind-minimal" aria-labelledby="ind-minimal-heading">
      <div className="container ind-minimal__container">
        {/* Top Editorial Header Row */}
        <div className="ind-minimal__header">
          <div className="ind-minimal__header-left">
            <h2 id="ind-minimal-heading" className="ind-minimal__heading">
              Industries We Serve
            </h2>
            <p className="ind-minimal__lead">
              We bring AI, intelligent monitoring and connected technology to real-world industrial and business operations.
            </p>
          </div>
          <Link to="/industries/hospitality-healthcare" className="ind-minimal__pill-btn ind-minimal__header-btn">
            Explore Industries
          </Link>
        </div>

        {/* Bottom Asymmetric 3-Card Grid */}
        <div
          ref={gridRef}
          className={`ind-minimal__grid${inView ? ' ind-minimal__grid--drop' : ''}`}
        >
          {/* Card 1: Wide Soft Gradient Feature Card */}
          <Link
            to="/industries/hospitality-healthcare"
            className="ind-min-card ind-min-card--wide"
          >
            <div className="ind-min-card__top">
              <span className="ind-min-card__index">01 · Hospitality &amp; Healthcare</span>
              <h3 className="ind-min-card__title">
                Safer spaces.<br />Seamless guest care.
              </h3>
            </div>

            <div className="ind-min-card__bottom">
              <p className="ind-min-card__desc">
                Enhance guest safety, manage occupancy, and streamline clinical operations using intelligent video analytics across every property.
              </p>
              <span className="ind-min-card__link">
                Explore Hospitality <span aria-hidden="true">&rarr;</span>
              </span>
            </div>

            <img
              src={hospitality3d}
              alt=""
              aria-hidden="true"
              className="ind-min-card__art ind-min-card__art--light"
              loading="lazy"
            />
          </Link>

          {/* Card 2: Dark Navy Compact Card */}
          <Link
            to="/industries/logistics-warehousing"
            className="ind-min-card ind-min-card--navy"
          >
            <div className="ind-min-card__top">
              <span className="ind-min-card__index">02 · Supply Chain</span>
              <h3 className="ind-min-card__title">
                Track every<br />shipment
              </h3>
            </div>

            <div className="ind-min-card__bottom">
              <p className="ind-min-card__desc">
                Digital purchase order management, order tracking, and improved warehouse visibility.
              </p>
              <span className="ind-min-card__link">
                Explore Warehousing <span aria-hidden="true">&rarr;</span>
              </span>
            </div>

            <img
              src={supplyChain3d}
              alt=""
              aria-hidden="true"
              className="ind-min-card__art ind-min-card__art--dark"
              loading="lazy"
            />
          </Link>

          {/* Card 3: Deep Midnight Compact Card */}
          <Link
            to="/industries/industrial-operations"
            className="ind-min-card ind-min-card--midnight"
          >
            <div className="ind-min-card__top">
              <span className="ind-min-card__index">03 · Industrial Ops</span>
              <h3 className="ind-min-card__title">
                Plant-wide<br />intelligence
              </h3>
            </div>

            <div className="ind-min-card__bottom">
              <p className="ind-min-card__desc">
                Connected operations, equipment monitoring, and unified OT/IT visibility across every shift.
              </p>
              <span className="ind-min-card__link">
                Explore Operations <span aria-hidden="true">&rarr;</span>
              </span>
            </div>

            <img
              src={industrialOps3d}
              alt=""
              aria-hidden="true"
              className="ind-min-card__art ind-min-card__art--dark"
              loading="lazy"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};
