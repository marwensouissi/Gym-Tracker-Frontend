import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkUser = async () => {
            const token = localStorage.getItem('token');
            const savedUser = localStorage.getItem('user');

            if (token && savedUser) {
                setUser(JSON.parse(savedUser));
            }
            setLoading(false);
        };
        checkUser();
    }, []);

    const login = async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            const { user: userData, token } = response.data; // Assuming response structure { user: {...}, token: "..." } based on common patterns, but checking docs: 
            // Swagger says /api/auth/login returns User object which includes token.
            // Schema User: { _id, name, email, token }
            // So response.data IS the user object with token inside.

            const userToSave = response.data;
            localStorage.setItem('token', userToSave.token);
            localStorage.setItem('user', JSON.stringify(userToSave));
            setUser(userToSave);
            return { success: true };
        } catch (error) {
            console.error('Login failed', error);
            return { success: false, message: error.response?.data?.message || 'Login failed' };
        }
    };

    const signup = async (name, email, password) => {
        try {
            const response = await api.post('/auth/register', { name, email, password });
            // Swagger says /api/auth/register returns User object (with token)
            const userToSave = response.data;
            localStorage.setItem('token', userToSave.token);
            localStorage.setItem('user', JSON.stringify(userToSave));
            setUser(userToSave);
            return { success: true };
        } catch (error) {
            console.error('Signup failed', error);
            return { success: false, message: error.response?.data?.message || 'Signup failed' };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
