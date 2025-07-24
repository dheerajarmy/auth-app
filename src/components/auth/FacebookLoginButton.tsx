import React, { useState } from 'react';
import FacebookLogin from '@greatsumini/react-facebook-login';
import type { SuccessResponse, ProfileSuccessResponse } from '@greatsumini/react-facebook-login';
import { motion } from 'framer-motion';

interface FacebookUser {
  name: string;
  email?: string;
  picture?: { data: { url: string } };
}

const FACEBOOK_APP_ID = 'YOUR_FACEBOOK_APP_ID'; // Replace with your actual Facebook App ID

const FacebookLoginButton: React.FC = () => {
  const [user, setUser] = useState<FacebookUser | null>(null);

  const handleLogout = () => setUser(null);

  const handleSuccess = (response: SuccessResponse) => {
    // The SuccessResponse may not have name/email/picture directly
    // Try to extract from response or from response.data
    const name = (response as any).name || (response as any).data?.name || 'Facebook User';
    const email = (response as any).email || (response as any).data?.email;
    const picture = (response as any).picture || (response as any).data?.picture;
    setUser({ name, email, picture });
  };

  const handleProfileSuccess = (profile: ProfileSuccessResponse) => {
    const name = profile.name || 'Facebook User';
    const email = profile.email;
    const picture = profile.picture;
    setUser({ name, email, picture });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full"
    >
      {user ? (
        <div className="flex flex-col items-center gap-2">
          {user.picture?.data.url && (
            <img src={user.picture.data.url} alt={user.name} className="rounded-full w-10 h-10" />
          )}
          <div className="font-semibold">{user.name}</div>
          {user.email && <div className="text-sm text-gray-500 dark:text-gray-400">{user.email}</div>}
          <button
            onClick={handleLogout}
            className="mt-2 w-full flex items-center justify-center px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
          >
            Logout
          </button>
        </div>
      ) : (
        <FacebookLogin
          appId={FACEBOOK_APP_ID}
          onSuccess={handleSuccess}
          onFail={() => alert('Facebook login failed')}
          onProfileSuccess={handleProfileSuccess}
          render={({ onClick }) => (
            <button
              onClick={onClick}
              className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24"><path fill="#1877F3" d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.019 4.388 10.995 10.125 11.854v-8.385H7.078v-3.47h3.047V9.413c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.491 0-1.953.926-1.953 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.068 24 18.092 24 12.073z"/></svg>
              Continue with Facebook
            </button>
          )}
        />
      )}
    </motion.div>
  );
};

export default FacebookLoginButton; 