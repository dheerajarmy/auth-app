import React from "react";
import { motion } from "framer-motion";
import { ThemeToggle } from "../ui/ThemeToggle";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  title,
  subtitle,
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-navy-950 dark:via-navy-900 dark:to-navy-800 flex items-center justify-center p-4 transition-all duration-700 ease-themeTransition">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob dark:bg-purple-900/40 dark:mix-blend-normal"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000 dark:bg-navy-600/40 dark:mix-blend-normal"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-4000 dark:bg-navy-700/40 dark:mix-blend-normal"></div>
      </div>

      {/* Theme Toggle */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-4 right-4 z-10"
      >
        <ThemeToggle />
      </motion.div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md mx-auto"
      >
        <div className="glass backdrop-blur-xl bg-white/80 dark:bg-navy-900/80 rounded-2xl shadow-2xl border border-white/20 dark:border-navy-700/60 p-8 transition-all duration-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-navy-50 mb-2 text-center drop-shadow-lg">{title}</h2>
          {subtitle && <p className="text-gray-600 dark:text-navy-200 mb-6 text-center">{subtitle}</p>}
          {children}
        </div>
      </motion.div>
    </div>
  );
};
