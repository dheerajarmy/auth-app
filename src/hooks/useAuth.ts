import { useState } from 'react';
import type { AuthState, LoginCredentials, PhoneAuthCredentials, SignupCredentials, User } from '../types/auth';
import { googleAuthService } from '../services/googleAuth';


export const useAuth = () => {
    const [authState, setAuthState] = useState<AuthState>({
        user: null,
        isLoading: false,
        error: null,
    });

    const login = async (credentials: LoginCredentials) => {
        setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            const user: User = {
                id: '1',
                email: credentials.email,
                name: credentials.email.split('@')[0],
                provider: 'email',
            };

            setAuthState({ user, isLoading: false, error: null });
        } catch (error) {
            setAuthState(prev => ({
                ...prev,
                isLoading: false,
                error: 'Invalid email or password',
            }));
        }
    };

    const signup = async (credentials: SignupCredentials) => {
        setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            const user: User = {
                id: '1',
                email: credentials.email,
                name: credentials.name,
                provider: 'email',
            };

            setAuthState({ user, isLoading: false, error: null });
        } catch (error) {
            setAuthState(prev => ({
                ...prev,
                isLoading: false,
                error: 'Failed to create account',
            }));
        }
    };

    const socialLogin = async (provider: 'google' | 'microsoft' | 'facebook') => {
        setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

        try {
            let user: User;

            if (provider === 'google') {
                const googleUser = await googleAuthService.signIn();
                if (googleUser) {
                    user = {
                        id: googleUser.sub,
                        email: googleUser.email,
                        name: googleUser.name,
                        provider: 'google',
                        avatar: googleUser.picture,
                    };
                } else {
                    throw new Error('Google authentication failed');
                }
            } else {
                // Simulate OAuth flow for other providers
                await new Promise(resolve => setTimeout(resolve, 2000));
                user = {
                    id: '1',
                    email: `user@${provider}.com`,
                    name: `${provider} User`,
                    provider,
                    avatar: `https://ui-avatars.com/api/?name=${provider}&background=random`,
                };
            }

            setAuthState({ user, isLoading: false, error: null });
        } catch (error) {
            setAuthState(prev => ({
                ...prev,
                isLoading: false,
                error: `Failed to login with ${provider}`,
            }));
        }
    };

    const phoneLogin = async (credentials: PhoneAuthCredentials) => {
        setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));

            if (credentials.otp) {
                const user: User = {
                    id: '1',
                    email: `${credentials.phoneNumber}@phone.auth`,
                    name: `User ${credentials.phoneNumber.slice(-4)}`,
                    provider: 'phone',
                };

                setAuthState({ user, isLoading: false, error: null });
            } else {
                // OTP sent successfully
                setAuthState(prev => ({ ...prev, isLoading: false }));
                return { otpSent: true };
            }
        } catch (error) {
            setAuthState(prev => ({
                ...prev,
                isLoading: false,
                error: 'Failed to authenticate with phone number',
            }));
        }
    };

    const logout = () => {
        setAuthState({ user: null, isLoading: false, error: null });
    };

    return {
        ...authState,
        login,
        signup,
        socialLogin,
        phoneLogin,
        logout,
    };
};
