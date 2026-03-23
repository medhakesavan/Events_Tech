import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const API_URL = 'http://localhost:5000/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('evently_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setAxiosAuth(parsedUser.token);
    }
    setLoading(false);
  }, []);

  const setAxiosAuth = (token) => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  };

  const login = async (email, password) => {
    try {
      const { data } = await axios.post(`${API_URL}/users/login`, { email, password });
      if (data.success) {
        setUser(data.data);
        setAxiosAuth(data.data.token);
        localStorage.setItem('evently_user', JSON.stringify(data.data));
        return { success: true };
      }
    } catch (error) {
        console.error('Login error', error);
      return { success: false, message: error.response?.data?.message || 'Login failed' };
    }
  };

  const signup = async (userData) => {
    try {
      const { data } = await axios.post(`${API_URL}/users/signup`, userData);
      if (data.success) {
        setUser(data.data);
        setAxiosAuth(data.data.token);
        localStorage.setItem('evently_user', JSON.stringify(data.data));
        return { success: true };
      }
    } catch (error) {
        console.error('Signup error', error);
      return { success: false, message: error.response?.data?.message || 'Signup failed' };
    }
  };

  const logout = () => {
    setUser(null);
    setAxiosAuth(null);
    localStorage.removeItem('evently_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
