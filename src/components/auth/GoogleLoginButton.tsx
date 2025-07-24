import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GoogleLogin, googleLogout } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';

interface GoogleUser {
  name: string;
  email: string;
  picture: string;
}

export const GoogleLoginButton: React.FC = () => {
  const [user, setUser] = useState<GoogleUser | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full"
    >
      {user ? (
        <div className="flex flex-col items-center gap-2">
          <img src={user.picture} alt={user.name} className="rounded-full w-10 h-10" />
          <div className="font-semibold">{user.name}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{user.email}</div>
          <button
            onClick={() => {
              googleLogout();
              setUser(null);
            }}
            className="mt-2 w-full flex items-center justify-center px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
          >
            Logout
          </button>
        </div>
      ) : (
        <GoogleLogin
          onSuccess={credentialResponse => {
            if (credentialResponse.credential) {
              const decoded: any = jwtDecode(credentialResponse.credential);
              setUser({
                name: decoded.name,
                email: decoded.email,
                picture: decoded.picture,
              });
            }
          }}
          onError={() => {
            alert('Login Failed');
          }}
          width="100%"
          useOneTap={false}
          theme="outline"
          size="large"
          text="continue_with"
          // The button will be rendered with the same look and feel as before
          // but using the official GoogleLogin logic
        />
      )}
    </motion.div>
  );
};
