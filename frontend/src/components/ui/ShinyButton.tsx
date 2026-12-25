import React from 'react';
import { Link } from 'react-router-dom';
import './ShinyButton.css';

interface ShinyButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export function ShinyButton({
  children,
  to,
  onClick,
  className = '',
  type = 'button',
}: ShinyButtonProps) {
  if (to) {
    return (
      <Link to={to} className={`shiny-cta ${className}`.trim()} onClick={onClick}>
        <span className="shiny-cta__label">{children}</span>
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={`shiny-cta ${className}`.trim()}
      onClick={onClick}
    >
      <span className="shiny-cta__label">{children}</span>
    </button>
  );
}
