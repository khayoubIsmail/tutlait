// frontend/src/components/common/Button.jsx
import React from 'react';

const Button = ({
  children,
  type = 'button',
  onClick,
  variant = 'primary',
  disabled = false,
  loading = false,
  fullWidth = true,
  className = '',
}) => {
  const baseStyles = `
    px-6 py-3 rounded-lg font-medium
    transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    ${fullWidth ? 'w-full' : ''}
  `;

  const variants = {
    primary: `
      bg-accent text-white 
      hover:bg-accent-hover 
      focus:ring-accent
    `,
    secondary: `
      bg-gray-200 text-gray-800 
      hover:bg-gray-300 
      focus:ring-gray-400
    `,
    outline: `
      border-2 border-accent text-accent 
      hover:bg-accent hover:text-white 
      focus:ring-accent
    `,
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {loading ? (
        <div className="flex items-center justify-center gap-2">
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span>Chargement...</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;