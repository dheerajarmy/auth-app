import React, { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

// Use HTMLMotionProps for proper motion.input typing
interface InputProps extends HTMLMotionProps<"input"> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = "", ...props }, ref) => {
    return (
      <div className="space-y-1">
        {label && (
          <label className="block text-sm font-medium text-gray-700 dark:text-navy-300">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
              <div className="text-gray-400 flex items-center justify-center">{icon}</div>
            </div>
          )}
          <motion.input
            ref={ref}
            className={`
              block w-full rounded-lg border-gray-300 dark:border-navy-700 
              bg-white dark:bg-navy-900 text-gray-900 dark:text-navy-100
              shadow-sm focus:border-primary-500 focus:ring-primary-500 
              sm:text-sm transition-all duration-500 ease-themeTransition
              ${icon ? "pl-10" : "pl-3"} pr-3 py-2
              ${
                error
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                  : ""
              }
              ${className}
            `}
            whileFocus={{ scale: 1.01 }}
            {...props}
          />
        </div>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-red-600 dark:text-red-400"
          >
            {error}
          </motion.p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
