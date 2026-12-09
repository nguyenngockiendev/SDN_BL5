import mongoose from 'mongoose';

export function checkId(id) {
  if (typeof id !== 'string' || !mongoose.isObjectIdOrHexString(id)) {
    throw { status: 400, message: 'ID không hợp lệ!' };
  }
}

export function requiredText(value, label) {
  if (typeof value !== 'string' || !value.trim())
    throw { status: 400, message: `Vui lòng nhập ${label}!` };
  return value.trim();
}

export function optionalText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export function today() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });
}

export function checkDueDate(value) {
  const date =
    typeof value === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    new Date(value + 'T00:00:00Z');
  if (
    !date ||
    !Number.isFinite(date.getTime()) ||
    date.toISOString().slice(0, 10) !== value ||
    value < today()
  ) {
    throw { status: 400, message: 'Ngày hẹn trả phải hợp lệ và từ hôm nay trở đi!' };
  }
  return value;
}

export function escapeSearch(value) {
  return optionalText(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
