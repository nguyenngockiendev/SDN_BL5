import { useState } from 'react';
import { registerUserAPI } from '../api/auth-api';

export default function useRegister() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const register = async (data) => {
    try {
      setLoading(true);
      setError('');
      return await registerUserAPI(data);
    } catch (error) {
      setError(
        error.response?.data?.message || 'Không kết nối được backend. Vui lòng kiểm tra server.',
      );
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { register, loading, error };
}
