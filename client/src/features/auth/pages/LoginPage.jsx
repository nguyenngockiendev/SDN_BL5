import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import LoginContent from '../components/LoginContent';
import useLogin from '../hooks/useLogin';
import { saveCurrentUser } from '../../../shared/utils/auth';

export default function LoginPage() {
  const { login, loading, error } = useLogin();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.title = 'Đăng nhập — Mượn Đồ Chơi';
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    const form = new FormData(event.currentTarget);
    const result = await login({ email: form.get('email'), password: form.get('password') });
    if (result?.success) {
      saveCurrentUser(result.data.user);
      navigate('/', { replace: true });
    }
  };

  return (
    <LoginContent
      onSubmit={onSubmit}
      loading={loading}
      error={error}
      message={location.state?.message}
      defaultEmail={location.state?.email || ''}
    />
  );
}
