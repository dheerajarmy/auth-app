# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# Auth App with Dark Mode & Google Authentication

A modern authentication application built with React, TypeScript, Tailwind CSS, and Framer Motion. Features dark mode support and Google Sign-In integration.

## ✨ Features

- 🌓 **Dark Mode Support** - Toggle between light and dark themes with smooth transitions
- 🔐 **Google Authentication** - Secure sign-in with Google Identity Services
- 📱 **Responsive Design** - Optimized for all screen sizes
- 🎨 **Modern UI** - Beautiful glassmorphism design with animations
- ⚡ **Fast Performance** - Built with Vite for optimal development experience
- 🎯 **TypeScript** - Full type safety throughout the application

## 🚀 Getting Started

### Prerequisites

- Node.js 16 or higher
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:4000`

## 🔧 Google Authentication Setup

To enable real Google authentication:

1. **Create a Google Cloud Project**:
   - Go to the [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one

2. **Enable Google Identity Services**:
   - Navigate to "APIs & Services" > "Library"
   - Search for "Google Identity" and enable the API

3. **Create OAuth 2.0 Credentials**:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth 2.0 Client ID"
   - Configure the consent screen if prompted
   - Add your domain to authorized origins (e.g., `http://localhost:4000`)

4. **Update the Client ID**:
   - Replace `your-google-client-id.apps.googleusercontent.com` in:
     - `src/services/googleAuth.ts`
     - `src/components/auth/GoogleLoginButton.tsx`
   - Use your actual Google Client ID

5. **Test the Integration**:
   - The app currently uses demo authentication for development
   - With a real Client ID, users can sign in with their Google accounts

## 🌓 Dark Mode

The app includes a sophisticated dark mode implementation:

- **Automatic Detection**: Respects user's system preference
- **Manual Toggle**: Use the theme toggle button in the top-right corner
- **Persistent**: Theme preference is saved to localStorage
- **Smooth Transitions**: Animated transitions between themes
- **Full Coverage**: All components support both light and dark modes

## 🎨 Styling

- **Tailwind CSS**: Utility-first CSS framework with dark mode classes
- **Custom Components**: Reusable UI components with consistent styling
- **Glassmorphism**: Modern design with backdrop blur effects
- **Animations**: Smooth animations with Framer Motion

## 📱 Components

### Authentication Components
- `LoginForm` - Email/password login
- `SignupForm` - User registration
- `SocialAuth` - Social media authentication
- `GoogleLoginButton` - Google-specific authentication

### UI Components
- `Button` - Styled button with variants
- `Input` - Form input with validation states
- `ThemeToggle` - Dark/light mode switcher

### Layout Components
- `AuthLayout` - Authentication page layout with background effects

## 🔐 Security Features

- Input validation and sanitization
- Secure token handling
- CSRF protection ready
- Secure authentication flows

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Project Structure

```
src/
├── components/         # React components
│   ├── auth/          # Authentication components
│   ├── layout/        # Layout components
│   └── ui/           # Reusable UI components
├── contexts/          # React contexts
├── hooks/            # Custom React hooks
├── services/         # External services (Google Auth, etc.)
├── types/            # TypeScript type definitions
└── utils/            # Utility functions
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the console for error messages
2. Ensure all dependencies are installed
3. Verify your Google Client ID configuration
4. Check that your development server is running on the correct port

For Google Authentication issues, verify:
- Your Client ID is correct
- Your domain is added to authorized origins
- The Google Identity Services script is loading properly

---

Built with ❤️ using React, TypeScript, and modern web technologies.

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
