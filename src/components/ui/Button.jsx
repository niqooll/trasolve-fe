// File: src/components/ui/Button.jsx - Add mobile optimization
function Button({ 
  children, 
  type = 'button', 
  onClick, 
  disabled = false,
  className = ''
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full px-4 py-3 font-semibold text-white bg-primary rounded-lg shadow-md 
                  hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 
                  focus:ring-primary transition-colors duration-300
                  min-h-[44px] touch-manipulation
                  disabled:opacity-50 disabled:cursor-not-allowed
                  active:scale-95 ${className}`}
      style={{
        WebkitTapHighlightColor: 'transparent',
      }}
    >
      {children}
    </button>
  );
}
export default Button;