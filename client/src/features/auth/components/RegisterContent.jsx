import { Link } from 'react-router-dom';
import AuthLayout from '../../../layouts/AuthLayout/AuthLayout';
import InputField from '../../../shared/components/InputField';

export default function RegisterContent({ onSubmit, loading, error }) {
  return (
    <AuthLayout title="Tạo tài khoản" description="Tham gia cộng đồng chia sẻ đồ chơi miễn phí.">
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
          label="Họ và tên"
          name="fullName"
          placeholder="Nhập họ và tên"
          autoComplete="name"
          required
          disabled={loading}
        />
        <InputField
          label="Email"
          name="email"
          type="email"
          placeholder="nhapemail@vidu.vn"
          autoComplete="email"
          required
          disabled={loading}
        />
        <InputField
          label="Mật khẩu"
          name="password"
          type="password"
          placeholder="Ít nhất 6 ký tự"
          autoComplete="new-password"
          minLength={6}
          required
          disabled={loading}
        />
        <InputField
          label="Xác nhận mật khẩu"
          name="confirmPassword"
          type="password"
          placeholder="Nhập lại mật khẩu"
          autoComplete="new-password"
          required
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full mt-xs px-lg py-sm min-h-[44px] rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container disabled:opacity-60"
        >
          {loading ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}
        </button>
      </form>
      <p className="pt-md border-t border-light-outline-variant text-center text-body-md text-light-on-surface-variant">
        Đã có tài khoản?{' '}
        <Link to="/login" className="font-label text-light-primary hover:underline">
          Đăng nhập
        </Link>
      </p>
    </AuthLayout>
  );
}
