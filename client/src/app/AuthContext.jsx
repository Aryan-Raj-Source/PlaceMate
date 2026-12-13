import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, getToken, saveToken } from '../lib/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(getToken()));
  useEffect(() => {
    if (!getToken()) return;
    api('/auth/me').then(({ user: currentUser }) => setUser(currentUser)).catch(() => saveToken(null)).finally(() => setLoading(false));
  }, []);

  const establishSession = useCallback((result) => {
    saveToken(result.token);
    setUser(result.user);
    return result.user;
  }, []);
  const login = useCallback(async (credentials) => establishSession(await api('/auth/login', { method: 'POST', body: credentials })), [establishSession]);
  const register = useCallback(async (details) => establishSession(await api('/auth/register', { method: 'POST', body: details })), [establishSession]);
  const logout = useCallback(async () => {
    try { if (getToken()) await api('/auth/logout', { method: 'POST' }); }
    finally { saveToken(null); setUser(null); }
  }, []);

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used within AuthProvider');
  return value;
}
