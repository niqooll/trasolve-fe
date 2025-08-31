// File: src/components/ui/Input.jsx
function Input({ 
  type = 'text', 
  value, 
  onChange, 
  placeholder, 
  required = false, 
  id, 
  name,
  autoComplete 
}) {
  return (
    <input
      id={id}
      name={name}
      type={type}
      required={required}
      value={value}
      onChange={onChange}
      autoComplete={autoComplete} // Fix untuk warning autocomplete
      className="w-full px-4 py-3 mt-1 bg-gray-50 border border-gray-300 rounded-lg shadow-sm 
                 focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none
                 min-h-[44px] touch-manipulation
                 text-base md:text-sm
                 transition-all duration-200
                 active:bg-gray-100" // Tambahan untuk feedback visual
      placeholder={placeholder}
      style={{
        WebkitAppearance: 'none',
        fontSize: '16px', // Prevents zoom on iOS
        WebkitTapHighlightColor: 'transparent', // Remove tap highlight
      }}
      onTouchStart={(e) => {
        // Pastikan touch event tidak diblok
        e.stopPropagation();
      }}
    />
  );
}
export default Input;