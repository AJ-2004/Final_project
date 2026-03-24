import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const API_URL = import.meta.env.VITE_API_URL;

    // 🔥 Initialize user from token
    useEffect(() => {
        const initAuth = async () => {
            try {
                const token = localStorage.getItem("token");

                if (!token) {
                    setUser(null);
                    return;
                }

                const res = await fetch(`${API_URL}/users/profile`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const data = await res.json();

                if (!res.ok) {
                    throw new Error("Invalid token");
                }

                setUser(data);
                localStorage.setItem('dysditect_user', JSON.stringify(data));

            } catch (error) {
                console.error("Auth init error:", error);
                setUser(null);
                localStorage.removeItem("token");
                localStorage.removeItem("dysditect_user");
            } finally {
                setLoading(false);
            }
        };

        initAuth();
    }, []);

    // 🔥 Login (store token + fetch profile)
    const login = async ({ token }) => {
        try {
            localStorage.setItem("token", token);

            const res = await fetch(`${API_URL}/users/profile`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error("Failed to fetch profile");
            }

            setUser(data);
            localStorage.setItem('dysditect_user', JSON.stringify(data));

        } catch (error) {
            console.error("Login error:", error);
            setUser(null);
        }
    };

    // 🔥 Logout
    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('dysditect_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);