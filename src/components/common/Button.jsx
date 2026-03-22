const Button = ({ children, className = "" }) => {
  return (
    <button
      className={`
        bg-gradient-to-r 
        from-[#C18C2C] via-[#FCF38A] to-[#C18C2C]
        text-black font-semibold
        px-6 py-3 rounded-full
        transition-all duration-300
        hover:scale-105
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;