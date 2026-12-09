import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RegisterContent from '../components/RegisterContent';
import useRegister from '../hooks/useRegister';

export default function RegisterPage() {
  const { register, loading, error } = useRegister();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Tạo tài khoản — Mượn Đồ Chơi';
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    const form = new FormData(event.currentTarget);
    const result = await register({
      fullName: form.get('fullName'),
      email: form.get('email'),
      password: form.get('password'),
      confirmPassword: form.get('confirmPassword'),
    });
    if (result?.success) {
      navigate('/login', {
        replace: true,
        state: { message: result.message, email: result.data.user.email },
      });
    }
  };

  return <RegisterContent onSubmit={onSubmit} loading={loading} error={error} />;
}
