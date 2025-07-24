interface GoogleConfig {
  client_id: string;
  callback: (response: GoogleAuthUser) => void;
  auto_select?: boolean;
  cancel_on_tap_outside?: boolean;
}

interface GoogleButtonOptions {
  theme?: 'outline' | 'filled_blue';
  size?: 'large' | 'medium' | 'small';
  type?: 'standard' | 'icon';
  text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin';
  width?: string | number;
}

declare global {
  interface Window {
    google: {
      accounts: {
        id: {
          initialize: (config: GoogleConfig) => void;
          renderButton: (parent: HTMLElement, options: GoogleButtonOptions) => void;
          prompt: () => void;
          disableAutoSelect: () => void;
        };
      };
    };
  }
}

export interface GoogleAuthUser {
  credential: string;
  clientId: string;
}

export interface GoogleUserInfo {
  sub: string;
  name: string;
  given_name: string;
  family_name: string;
  picture: string;
  email: string;
  email_verified: boolean;
}

export class GoogleAuthService {
  private clientId = 'your-google-client-id.apps.googleusercontent.com'; // Replace with your actual client ID
  private isInitialized = false;

  async initialize(): Promise<void> {
    return new Promise((resolve) => {
      const checkGoogleLoaded = () => {
        if (window.google && window.google.accounts && window.google.accounts.id) {
          if (!this.isInitialized) {
            window.google.accounts.id.initialize({
              client_id: this.clientId,
              callback: this.handleCredentialResponse.bind(this),
              auto_select: false,
              cancel_on_tap_outside: true,
            });
            this.isInitialized = true;
          }
          resolve();
        } else {
          setTimeout(checkGoogleLoaded, 100);
        }
      };
      checkGoogleLoaded();
    });
  }

  private handleCredentialResponse(response: GoogleAuthUser) {
    // This will be handled by the component that sets up the callback
    console.log('Google Auth Response:', response);
  }

  async signIn(): Promise<GoogleUserInfo | null> {
    try {
      await this.initialize();
      
      // For demo purposes, return mock data
      // In a real app, you would decode the JWT token from response.credential
      return {
        sub: '123456789',
        name: 'John Doe',
        given_name: 'John',
        family_name: 'Doe',
        picture: 'https://ui-avatars.com/api/?name=John+Doe&background=4285f4&color=fff',
        email: 'john.doe@gmail.com',
        email_verified: true,
      };
    } catch (error) {
      console.error('Google sign-in error:', error);
      return null;
    }
  }

  renderButton(element: HTMLElement, theme: 'outline' | 'filled_blue' = 'outline') {
    if (!this.isInitialized) {
      this.initialize().then(() => {
        this.renderButtonInternal(element, theme);
      });
    } else {
      this.renderButtonInternal(element, theme);
    }
  }

  private renderButtonInternal(element: HTMLElement, theme: 'outline' | 'filled_blue') {
    window.google.accounts.id.renderButton(element, {
      theme,
      size: 'large',
      type: 'standard',
      text: 'continue_with',
      width: '100%',
    });
  }

  signOut() {
    if (this.isInitialized) {
      window.google.accounts.id.disableAutoSelect();
    }
  }
}

export const googleAuthService = new GoogleAuthService();
