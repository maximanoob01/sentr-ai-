import React from 'react';
import { Link } from 'react-router-dom';
import './NotFoundPage.css';

export const NotFoundPage: React.FC = () => {
  return (
    <main className="notfound-page" aria-labelledby="notfound-heading">
      {/* Left Unplugged Cable & Prong Plug */}
      <svg
        className="notfound-plug notfound-plug--left"
        viewBox="0 0 260 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Cord */}
        <path
          d="M-10 175 C 35 215, 78 210, 88 158 C 95 122, 108 106, 134 102"
          stroke="#CBD5F0"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        {/* Blue plug body (cylinder side) */}
        <path
          d="M128 60 L158 50 C174 45, 192 66, 197 92 C202 118, 192 142, 176 146 L146 155 C130 159, 114 139, 109 113 C104 87, 112 65, 128 60 Z"
          fill="#3B4EFE"
        />
        {/* White plug front disc */}
        <ellipse
          cx="166"
          cy="98"
          rx="30"
          ry="49"
          transform="rotate(-14 166 98)"
          fill="#FFFFFF"
          stroke="#DCE3F5"
          strokeWidth="2.5"
        />
        {/* Inner subtle ring */}
        <ellipse
          cx="170"
          cy="97"
          rx="22"
          ry="38"
          transform="rotate(-14 170 97)"
          fill="#F8FAFF"
          stroke="#E6ECFA"
          strokeWidth="1.5"
        />
        {/* Top prong */}
        <path
          d="M170 81 L212 69"
          stroke="#CBD5F0"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <ellipse cx="170" cy="81" rx="4.5" ry="5" fill="#DCE3F5" />
        {/* Bottom prong */}
        <path
          d="M178 112 L220 100"
          stroke="#CBD5F0"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <ellipse cx="178" cy="112" rx="4.5" ry="5" fill="#DCE3F5" />
      </svg>

      {/* Center 404 Content */}
      <div className="notfound-center">
        <h1 id="notfound-heading" className="notfound-code">404</h1>
        <h2 className="notfound-title">Page not found</h2>
        <p className="notfound-desc">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link to="/" className="notfound-btn">
          Go back home
        </Link>
      </div>

      {/* Right Unplugged Socket & Cable */}
      <svg
        className="notfound-plug notfound-plug--right"
        viewBox="0 0 260 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Cord */}
        <path
          d="M142 96 C 175 94, 185 112, 208 115 C 230 118, 245 102, 272 108"
          stroke="#CBD5F0"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        {/* Blue socket body */}
        <path
          d="M66 56 L108 46 C125 42, 143 63, 148 90 C153 117, 143 142, 126 146 L84 156 C67 160, 50 139, 45 112 C40 85, 49 60, 66 56 Z"
          fill="#3B4EFE"
        />
        {/* White front rim */}
        <ellipse
          cx="114"
          cy="97"
          rx="31"
          ry="50"
          transform="rotate(-12 114 97)"
          fill="#FFFFFF"
          stroke="#DCE3F5"
          strokeWidth="2.5"
        />
        {/* Inner socket circle */}
        <ellipse
          cx="118"
          cy="97"
          rx="16"
          ry="25"
          transform="rotate(-12 118 97)"
          fill="#CBD5F0"
        />
      </svg>
    </main>
  );
};
