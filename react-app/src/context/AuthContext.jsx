import { createContext, useContext, useState, useEffect } from 'react';
import * as authAPI from '../api/auth.js';

const AuthContext = createContext(null);

function getProfile(email) {
  try { return JSON.parse(localStorage.getItem(`ap_profile_${email}`) || '{}'); } catch { return {}; }
}

function saveProfile(email, data) {
  localStorage.setItem(`ap_profile_${email}`, JSON.stringify(data));
}

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null);
  const [token,   setToken]   = useState(null);
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = localStorage.getItem('auth_token');
    const u = localStorage.getItem('auth_user');
    if (t && u) {
      try {
        const parsed = JSON.parse(u);
        setToken(t);
        setUser(parsed);
        setProfile(getProfile(parsed.email));
      } catch {}
    }
    setLoading(false);
  }, []);

  async function login(email, password) {
    const result = await authAPI.login(email, password);
    localStorage.setItem('auth_token', result.token);
    localStorage.setItem('auth_user', JSON.stringify(result.user));
    setToken(result.token);
    setUser(result.user);
    setProfile(getProfile(email));
    return result;
  }

  async function register(name, email, password) {
    const result = await authAPI.register(name, email, password);
    localStorage.setItem('auth_token', result.token);
    localStorage.setItem('auth_user', JSON.stringify(result.user));
    setToken(result.token);
    setUser(result.user);
    setProfile({});
    return result;
  }

  function updateProfile(data) {
    const updated = { ...profile, ...data };
    saveProfile(user.email, updated);
    setProfile(updated);
    if (data.name && data.name !== user.name) {
      const updatedUser = { ...user, name: data.name };
      localStorage.setItem('auth_user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  }

  async function changePassword(currentPassword, newPassword) {
    await authAPI.changePassword(currentPassword, newPassword);
  }

  function logout() {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    setToken(null);
    setUser(null);
    setProfile({});
  }

  return (
    <AuthContext.Provider value={{
      user, token, profile, loading,
      isLoggedIn: !!token,
      login, register, logout, updateProfile, changePassword,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
