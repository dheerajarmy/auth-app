import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AuthLayout } from "./components/layout/AuthLayout";
import { LoginForm } from "./components/auth/LoginForm";
import { SignupForm } from "./components/auth/SignupForm";
import { ResetPasswordForm } from "./components/auth/ResetPasswordForm";
import { Button } from "./components/ui/Button";
import { useAuth } from "./hooks/useAuth";
import { LogOut, User, Settings } from "lucide-react";

type AuthMode = "login" | "signup" | "reset-password";

const AuthApp: React.FC = () => {
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const {
    user,
    login,
    signup,
    socialLogin,
    phoneLogin,
    logout,
    isLoading,
    error,
  } = useAuth();

  const handleForgotPassword = () => {
    setAuthMode("reset-password");
  };

  const handleResetPassword = async (email: string) => {
    // Simulate API call for password reset
    await new Promise(resolve => setTimeout(resolve, 1500));
    // In a real app, you would call your API here
    console.log("Password reset requested for:", email);
  };

  const handleBackToLogin = () => {
    setAuthMode("login");
  };

  if (user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="container mx-auto px-4 py-16"
        >
          <div className="max-w-2xl mx-auto">
            <div className="glass backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700/50 p-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500 to-blue-600 rounded-full shadow-lg mb-4">
                  <User className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Welcome back!
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  You've successfully signed in to your account
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-6 mb-6">
                <div className="flex items-center space-x-4">
                  {user.avatar && (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-12 h-12 rounded-full"
                    />
                  )}
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                      {user.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {user.email}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 capitalize">
                      Signed in via {user.provider}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button variant="outline" className="flex-1">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
                <Button onClick={logout} variant="outline" className="flex-1">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <AuthLayout
      title={
        authMode === "login" 
          ? "Welcome back" 
          : authMode === "signup" 
          ? "Create account" 
          : "Reset password"
      }
      subtitle={
        authMode === "login"
          ? "Sign in to your account"
          : authMode === "signup"
          ? "Get started with your free account"
          : "We'll send you a reset link"
      }
    >
      <AnimatePresence mode="wait">
        {authMode === "login" ? (
          <motion.div
            key="login"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <LoginForm
              onLogin={login}
              onPhoneLogin={phoneLogin}
              onSocialLogin={socialLogin}
              onForgotPassword={handleForgotPassword}
              loading={isLoading}
              error={error}
            />
          </motion.div>
        ) : authMode === "signup" ? (
          <motion.div
            key="signup"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <SignupForm
              onSignup={signup}
              onSocialLogin={socialLogin}
              loading={isLoading}
              error={error}
            />
          </motion.div>
        ) : (
          <motion.div
            key="reset-password"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ResetPasswordForm
              onResetPassword={handleResetPassword}
              onBack={handleBackToLogin}
              loading={isLoading}
              error={error}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Auth Mode */}
      {authMode !== "reset-password" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-center"
        >
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {authMode === "login"
              ? "Don't have an account?"
              : "Already have an account?"}{" "}
            <button
              onClick={() =>
                setAuthMode(authMode === "login" ? "signup" : "login")
              }
              className="font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 transition-colors"
            >
              {authMode === "login" ? "Sign up" : "Sign in"}
            </button>
          </p>
        </motion.div>
      )}
    </AuthLayout>
  );
};

export default AuthApp;
