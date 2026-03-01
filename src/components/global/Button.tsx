const Button = ({
  spacing = "sm",
  variant = "primary",
  fullWidth = false,
  href,
  children,
  onClick,
}: {
  spacing?: "sm" | "md" | "lg";
  variant?: "primary" | "black";
  fullWidth?: boolean;
  href?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) => {
  const spacings = {
    sm: "py-2 px-5 md:py-3 md:px-7",
    md: "py-3 px-5 md:py-3.5 md:px-7",
    lg: "py-3 px-5 md:py-4 md:px-7",
  };
  const variants = {
    primary:
      "bg-gradient-to-r from-[#FF6C24] to-[#FFC272] hover:from-[#1C1C1C] hover:to-[#1C1C1C]",
    black: "bg-[#1C1C1C] hover:bg-gradient-to-r from-[#FF6C24] to-[#FFC272]",
  };
  const className = `rounded-lg text-sm md:text-base inline-flex gap-1.5 md:gap-2.5 justify-center items-center text-white ${
    fullWidth ? "w-full" : ""
  } ${spacings[spacing]} ${variants[variant]}`;

  if (href) {
    return (
      <a href={href} target="_blank" className={className}>
        {children}
      </a>
    );
  }

  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
