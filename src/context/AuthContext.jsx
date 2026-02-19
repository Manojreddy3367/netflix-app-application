import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('netflix_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const signup = async (userData) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const existingUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');

                if (existingUsers.some(u => u.email === userData.email)) {
                    toast.error('Email already exists');
                    reject('Email already exists');
                    return;
                }

                const newUser = { ...userData, id: Date.now() };
                const updatedUsers = [...existingUsers, newUser];

                localStorage.setItem('registered_users', JSON.stringify(updatedUsers));
                localStorage.setItem('netflix_user', JSON.stringify(newUser));

                setUser(newUser);
                toast.success('Account created successfully!');
                resolve(newUser);
            }, 1000);
        });
    };

    const login = async (email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const existingUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
                const validUser = existingUsers.find(u => u.email === email && u.password === password);

                if (validUser) {
                    localStorage.setItem('netflix_user', JSON.stringify(validUser));
                    setUser(validUser);
                    toast.success('Logged in successfully!');
                    resolve(validUser);
                } else {
                    toast.error('Invalid email or password');
                    reject('Invalid credentials');
                }
            }, 1000);
        });
    };

    const logout = () => {
        localStorage.removeItem('netflix_user');
        setUser(null);
        toast.success('Logged out successfully');
    };

    return (
        <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
