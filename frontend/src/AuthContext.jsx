import { createContext, useContext, useMemo, useState } from 'react';
import { currentUser } from './api.js';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => currentUser());
  const logout = () => {
    localStorage.removeItem('mv_token');
    localStorage.removeItem('mv_user');
    setUser(null);
  };
  const value = useMemo(() => ({ user, setUser, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
