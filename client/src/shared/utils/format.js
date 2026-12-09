export const toyStatus = {
  available: 'Có thể mượn',
  reserved: 'Đã giữ chỗ',
  borrowed: 'Đang cho mượn',
  hidden: 'Tạm ẩn',
};
export const approvalStatus = {
  pending: 'Chờ Admin duyệt',
  approved: 'Đã duyệt',
  rejected: 'Bị từ chối',
  hidden: 'Admin đã ẩn',
};
export const loanStatus = {
  pending: 'Chờ duyệt',
  reserved: 'Đã giữ chỗ',
  borrowing: 'Đang mượn',
  return_requested: 'Chờ nhận lại',
  returned: 'Đã trả',
  rejected: 'Đã từ chối',
  cancelled: 'Đã hủy',
};
export const conditions = {
  new: 'Như mới',
  good: 'Đã dùng, còn tốt',
  worn: 'Có dấu hiệu đã sử dụng',
};
export function formatDate(value) {
  return value ? new Date(value).toLocaleDateString('vi-VN') : 'Chưa ghi nhận';
}
export function errorMessage(error) {
  return error.response?.data?.message || 'Không kết nối được server. Vui lòng thử lại!';
}
