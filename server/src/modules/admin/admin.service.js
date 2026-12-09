import Users from '../../models/Users.js';
import { checkId, escapeSearch } from '../../shared/utils/validation.js';

export const getUsers = (query) => {
  const filter = {};
  if (query.search)
    filter.$or = [
      { fullName: { $regex: escapeSearch(query.search), $options: 'i' } },
      { email: { $regex: escapeSearch(query.search), $options: 'i' } },
    ];
  return Users.find(filter).sort({ createdAt: -1 }).lean();
};

export const setUserStatus = async (id, data, user) => {
  checkId(id);
  if (String(user._id) === id)
    throw { status: 400, message: 'Bạn không thể tự khóa tài khoản đang dùng!' };
  if (!['active', 'inactive'].includes(data.status))
    throw { status: 400, message: 'Trạng thái tài khoản không hợp lệ!' };
  const account = await Users.findByIdAndUpdate(
    id,
    { status: data.status },
    { returnDocument: 'after' },
  );
  if (!account) throw { status: 404, message: 'Không tìm thấy tài khoản!' };
  return account;
};
