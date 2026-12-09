export const sendSuccess = (res, status = 200, message = 'Thành công!', data = null) =>
  res.status(status).json({ success: true, message, data });

export const sendError = (res, error) => {
  if (error.code === 11000) {
    let message = 'Dữ liệu đã tồn tại!';
    if (error.keyPattern?.email) message = 'Email này đã được đăng ký!';
    if (error.keyPattern?.name) message = 'Tên danh mục đã tồn tại!';
    if (error.keyPattern?.borrower) message = 'Bạn đã có yêu cầu chờ duyệt cho món này!';
    return res.status(409).json({ success: false, message });
  }
  if (error.name === 'VersionError')
    return res
      .status(409)
      .json({ success: false, message: 'Dữ liệu vừa thay đổi. Vui lòng tải lại!' });
  const status =
    error.status || (error.name === 'ValidationError' || error.name === 'CastError' ? 400 : 500);
  return res
    .status(status)
    .json({ success: false, message: error.message || 'Lỗi máy chủ nội bộ!' });
};
