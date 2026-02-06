import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  withIcon?: boolean;
  pulsing?: boolean;
  href?: string;
  external?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  withIcon = false, 
  pulsing = false,
  href,
  external = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "px-8 py-4 rounded-full font-bold uppercase tracking-wider transition-all duration-300 transform hover:scale-105 flex items-center gap-2 justify-center";
  
  const variants = {
    primary: "bg-gradient-to-r from-gold to-gold-light text-black shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] border border-transparent",
    outline: "bg-transparent border border-gold text-gold hover:bg-gold/10"
  };

  const pulseClass = pulsing ? "animate-pulse" : "";
  const classes = `${baseStyles} ${variants[variant]} ${pulseClass} ${className}`;

  if (href) {
    return (
      <a 
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classes}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
        {withIcon && <ArrowRight className="w-5 h-5" />}
      </a>
    );
  }

  return (
    <button 
      className={classes}
      {...props}
    >
      {children}
      {withIcon && <ArrowRight className="w-5 h-5" />}
    </button>
  );
};