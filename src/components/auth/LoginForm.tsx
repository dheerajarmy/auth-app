import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, Phone, ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Checkbox } from "../ui/Checkbox";
import { SocialAuth } from "./SocialAuth";
import {
  validateEmail,
  validatePassword,
  validatePhone,
  validateOTP,
} from "../../utils/validation";
import type { LoginCredentials, PhoneAuthCredentials } from "../../types/auth";

interface LoginFormProps {
  onLogin: (credentials: LoginCredentials) => void;
  onPhoneLogin: (
    credentials: PhoneAuthCredentials
  ) => Promise<{ otpSent?: boolean } | void>;
  onSocialLogin: (provider: "google" | "microsoft" | "facebook") => void;
  onForgotPassword?: () => void;
  loading: boolean;
  error: string | null;
}

type LoginMethod = "email" | "phone";

export const LoginForm: React.FC<LoginFormProps> = ({
  onLogin,
  onPhoneLogin,
  onSocialLogin,
  onForgotPassword,
  loading,
  error,
}) => {
  const [loginMethod, setLoginMethod] = useState<LoginMethod>("email");
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const [emailForm, setEmailForm] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [phoneForm, setPhoneForm] = useState({
    phoneNumber: "",
    otp: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    const emailError = validateEmail(emailForm.email);
    const passwordError = validatePassword(emailForm.password);

    if (emailError) newErrors.email = emailError;
    if (passwordError) newErrors.password = passwordError;

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onLogin(emailForm);
    }
  };

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!otpSent) {
      const phoneError = validatePhone(phoneForm.phoneNumber);
      if (phoneError) newErrors.phoneNumber = phoneError;
    } else {
      const otpError = validateOTP(phoneForm.otp);
      if (otpError) newErrors.otp = otpError;
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      if (!otpSent) {
        const result = await onPhoneLogin({
          phoneNumber: phoneForm.phoneNumber,
        });
        if (result?.otpSent) {
          setOtpSent(true);
        }
      } else {
        await onPhoneLogin({
          phoneNumber: phoneForm.phoneNumber,
          otp: phoneForm.otp,
        });
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Login Method Toggle */}
      <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
        {(["email", "phone"] as LoginMethod[]).map((method) => (
          <button
            key={method}
            onClick={() => {
              setLoginMethod(method);
              setErrors({});
              setOtpSent(false);
            }}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
              loginMethod === method
                ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm"
                : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
            }`}
          >
            {method === "email" ? (
              <div className="flex items-center justify-center">
                <Mail className="w-4 h-4 mr-2" />
                Email
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <Phone className="w-4 h-4 mr-2" />
                Phone
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm"
        >
          {error}
        </motion.div>
      )}

      {/* Email Login Form */}
      {loginMethod === "email" && (
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          <Input
            type="email"
            placeholder="Enter your email"
            value={emailForm.email}
            onChange={(e) =>
              setEmailForm((prev) => ({ ...prev, email: e.target.value }))
            }
            error={errors.email}
            icon={<Mail className="w-4 h-4" />}
          />

          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={emailForm.password}
              onChange={(e) =>
                setEmailForm((prev) => ({ ...prev, password: e.target.value }))
              }
              error={errors.password}
              icon={<Lock className="w-4 h-4" />}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 z-20"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>

          <div className="flex items-center justify-between">
            <Checkbox
              checked={emailForm.rememberMe}
              onChange={(checked) =>
                setEmailForm((prev) => ({ ...prev, rememberMe: checked }))
              }
              label="Remember me"
            />
            <button
              type="button"
              onClick={onForgotPassword}
              className="text-sm text-primary-600 hover:text-primary-500 dark:text-primary-400 hover:underline"
            >
              Forgot password?
            </button>
          </div>

          <Button type="submit" loading={loading} className="w-full">
            Sign In
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </form>
      )}

      {/* Phone Login Form */}
      {loginMethod === "phone" && (
        <form onSubmit={handlePhoneSubmit} className="space-y-4">
          {!otpSent ? (
            <Input
              type="tel"
              placeholder="+1 (555) 123-4567"
              value={phoneForm.phoneNumber}
              onChange={(e) =>
                setPhoneForm((prev) => ({
                  ...prev,
                  phoneNumber: e.target.value,
                }))
              }
              error={errors.phoneNumber}
              icon={<Phone className="w-4 h-4" />}
            />
          ) : (
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-green-700 dark:text-green-400 text-sm"
              >
                OTP sent to {phoneForm.phoneNumber}
              </motion.div>
              <Input
                type="text"
                placeholder="Enter 6-digit OTP"
                value={phoneForm.otp}
                onChange={(e) =>
                  setPhoneForm((prev) => ({
                    ...prev,
                    otp: e.target.value.replace(/\D/g, "").slice(0, 6),
                  }))
                }
                error={errors.otp}
                maxLength={6}
              />
              <button
                type="button"
                onClick={() => setOtpSent(false)}
                className="text-sm text-primary-600 hover:text-primary-500 dark:text-primary-400"
              >
                Change phone number
              </button>
            </div>
          )}

          <Button type="submit" loading={loading} className="w-full">
            {otpSent ? "Verify OTP" : "Send OTP"}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </form>
      )}

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300 dark:border-navy-700" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white dark:bg-navy-900 text-gray-500 dark:text-navy-400">
            Or continue with
          </span>
        </div>
      </div>

      {/* Social Authentication */}
      <SocialAuth onSocialLogin={onSocialLogin} loading={loading} />
    </motion.div>
  );
};
