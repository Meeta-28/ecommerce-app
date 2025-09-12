import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const saved = localStorage.getItem('auth');
    return saved ? JSON.parse(saved) : { user: null, token: null };
  });

  const login = (userData) => {
    const newAuth = {
      token: userData.token,
      user: {
        userId: userData.userId,
        username: userData.username,
        email: userData.email,
      },
    };
    setAuth(newAuth);
    localStorage.setItem('auth', JSON.stringify(newAuth));
  };

  const logout = () => {
    setAuth({ user: null, token: null });
    localStorage.removeItem('auth');
    localStorage.removeItem('cart'); // clear cart on logout
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
