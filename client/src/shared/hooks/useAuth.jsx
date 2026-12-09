import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, clearCurrentUser } from '../utils/auth';

export default function useAuth() {
  const [user, setUser] = useState(getCurrentUser);
  const navigate = useNavigate();

  useEffect(() => {
    const updateUser = () => setUser(getCurrentUser());
    window.addEventListener('auth-changed', updateUser);
    window.addEventListener('storage', updateUser);
    return () => {
      window.removeEventListener('auth-changed', updateUser);
      window.removeEventListener('storage', updateUser);
    };
  }, []);

  const logout = () => {
    clearCurrentUser();
    navigate('/login');
  };

  return { user, logout };
}
