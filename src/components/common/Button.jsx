const Button = ({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  className = '',
  fullWidth = false
}) => {
  const baseStyles = 'rounded-lg font-medium transition-colors duration-200 h-14 px-6 text-base';

  const variants = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed',
    secondary: 'bg-white text-blue-500 border border-blue-500 hover:bg-blue-50 disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-300 disabled:cursor-not-allowed',
    minimal: 'bg-transparent text-blue-500 hover:underline'
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
