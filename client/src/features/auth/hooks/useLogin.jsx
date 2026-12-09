import { useState } from 'react';
import { loginUserAPI } from '../api/auth-api';

export default function useLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const login = async (data) => {
    try {
      setLoading(true);
      setError('');
      return await loginUserAPI(data);
    } catch (error) {
      setError(
        error.response?.data?.message || 'Không kết nối được backend. Vui lòng kiểm tra server.',
      );
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
}
