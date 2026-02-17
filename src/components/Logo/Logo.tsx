import React from 'react';
import logoImage from '../../assets/logoTodo.png';
import './Logo.css';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 'medium', className = '' }) => {
  return (
    <div className={`logo logo--${size} ${className}`}>
      <img src={logoImage} alt="Todo App Logo" className="logo__image" />
    </div>
  );
};

export default Logo;
