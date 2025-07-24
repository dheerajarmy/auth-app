import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: React.ReactNode;
  error?: string;
  className?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  label,
  error,
  className = "",
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      <label className="flex items-start cursor-pointer group">
        <div className="relative flex items-center">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            className="sr-only"
          />
          <motion.div
            whileTap={{ scale: 0.95 }}
            className={`
              w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200
              ${
                checked
                  ? "bg-blue-600 border-blue-600 shadow-md"
                  : "bg-white dark:bg-gray-800 border-gray-400 dark:border-gray-600 group-hover:border-blue-500 shadow-sm"
              }
              ${error ? "border-red-500" : ""}
            `}
          >
            <motion.div
              initial={false}
              animate={{
                scale: checked ? 1 : 0,
                opacity: checked ? 1 : 0,
              }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
              style={{ color: '#ffffff' }}
            >
              <Check className="w-3 h-3 text-white" strokeWidth={3} style={{ color: '#ffffff' }} />
            </motion.div>
          </motion.div>
        </div>
        <div className="ml-3 flex-1">
          <div className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors duration-200 font-medium">
            {label}
          </div>
        </div>
      </label>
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
};
