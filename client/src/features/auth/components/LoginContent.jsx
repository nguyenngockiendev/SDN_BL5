import { Link } from 'react-router-dom';
import AuthLayout from '../../../layouts/AuthLayout/AuthLayout';
import InputField from '../../../shared/components/InputField';

export default function LoginContent({ onSubmit, loading, error, message, defaultEmail }) {
  return (
    <AuthLayout title="Đăng nhập" description="Đăng nhập để mượn hoặc chia sẻ đồ chơi của bạn.">
      {message && (
        <p
          role="status"
          className="p-md rounded-md bg-success-container text-on-success-container text-body-sm"
        >
          {message}
        </p>
      )}
      {error && (
        <p
          role="alert"
          className="p-md rounded-md bg-light-error-container text-light-on-error-container text-body-sm"
        >
          {error}
        </p>
      )}
      <form onSubmit={onSubmit} className="flex flex-col gap-md">
        <InputField
          label="Email"
          name="email"
          type="email"
          placeholder="nhapemail@vidu.vn"
          defaultValue={defaultEmail}
          autoComplete="email"
          required
          disabled={loading}
        />
        <InputField
          label="Mật khẩu"
          name="password"
          type="password"
          placeholder="Nhập mật khẩu"
          autoComplete="current-password"
          required
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full mt-xs px-lg py-sm min-h-[44px] rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container disabled:opacity-60"
        >
          {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
        </button>
      </form>
      <p className="pt-md border-t border-light-outline-variant text-center text-body-md text-light-on-surface-variant">
        Chưa có tài khoản?{' '}
        <Link to="/register" className="font-label text-light-primary hover:underline">
          Tạo tài khoản
        </Link>
      </p>
    </AuthLayout>
  );
}
