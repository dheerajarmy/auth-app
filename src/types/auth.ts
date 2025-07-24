export interface User {
    id: string;
    email: string;
    name: string;
    avatar?: string;
    provider: 'email' | 'google' | 'microsoft' | 'facebook' | 'phone';
}

export interface AuthState {
    user: User | null;
    isLoading: boolean;
    error: string | null;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface SignupCredentials {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export interface PhoneAuthCredentials {
    phoneNumber: string;
    otp?: string;
}

export interface ResetPasswordCredentials {
    email: string;
}

export interface SocialAuthProvider {
    id: 'google' | 'microsoft' | 'facebook';
    name: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    color: string;
    bgColor: string;
}
