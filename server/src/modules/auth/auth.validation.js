export const validateLogin = (data) => {
  if (
    typeof data?.email !== 'string' ||
    !data.email.trim() ||
    typeof data?.password !== 'string' ||
    !data.password
  ) {
    return 'Vui lòng nhập đầy đủ email và mật khẩu!';
  }
  return null;
};

export const validateRegister = (data) => {
  if (typeof data?.fullName !== 'string' || !data.fullName.trim()) {
    return 'Vui lòng nhập họ và tên!';
  }
  const loginError = validateLogin(data);
  if (loginError) return loginError;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    return 'Email không hợp lệ!';
  }
  if (data.password.length < 6) return 'Mật khẩu phải có ít nhất 6 ký tự!';
  if (data.password !== data.confirmPassword) return 'Mật khẩu nhập lại không khớp!';
  return null;
};
