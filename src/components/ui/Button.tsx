import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { Loader2 } from "lucide-react";

// Use HTMLMotionProps instead of extending HTMLButtonElement attributes
interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  children,
  className = "",
  ...props // These props will now be properly typed for motion.button
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus-ring disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl relative z-10 font-semibold border-0 text-white transition-colors duration-300",
    secondary:
      "bg-navy-700 hover:bg-navy-800 shadow-lg hover:shadow-xl relative z-10 font-semibold border-0 text-white transition-colors duration-300",
    outline:
      "border-2 border-gray-300 dark:border-navy-600 hover:border-primary-500 dark:hover:border-primary-400 text-gray-700 dark:text-navy-200 hover:text-primary-600 dark:hover:text-primary-300 relative z-10 bg-transparent transition-colors duration-300",
    ghost:
      "text-gray-600 dark:text-navy-300 hover:text-gray-900 dark:hover:text-navy-50 hover:bg-gray-100 dark:hover:bg-navy-800 relative z-10 border-0 bg-transparent transition-colors duration-300",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  // Determine text color based on variant
  const getTextColor = () => {
    if (variant === 'primary' || variant === 'secondary') {
      return '#ffffff';
    }
    return undefined;
  };

  const textColor = getTextColor();

  return (
    <motion.button
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      style={{
        color: textColor,
        ...props.style,
      }}
      {...props}
    >
      {loading && (
        <Loader2 
          className="w-4 h-4 mr-2 animate-spin" 
          style={{ color: textColor }}
        />
      )}
      <span style={{ color: textColor, display: 'flex', alignItems: 'center' }}>
        {children}
      </span>
    </motion.button>
  );
};
