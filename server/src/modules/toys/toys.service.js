import Toys from '../../models/Toys.js';
import Categories from '../../models/Categories.js';
import BorrowRequests from '../../models/BorrowRequests.js';
import Users from '../../models/Users.js';
import {
  checkId,
  requiredText,
  optionalText,
  escapeSearch,
} from '../../shared/utils/validation.js';

const populateToy = [
  { path: 'category', select: 'name active' },
  { path: 'owner', select: 'fullName email phone contactDetails status' },
];

export const getToys = async (query) => {
  const filter = { approvalStatus: 'approved', status: { $ne: 'hidden' } };
  if (query.search) filter.name = { $regex: escapeSearch(query.search), $options: 'i' };
  if (query.category) {
    checkId(query.category);
    filter.category = query.category;
  }
  const owners = await Users.find({ status: 'active' }).distinct('_id');
  filter.owner = { $in: owners };
  return Toys.find(filter).populate(populateToy).sort({ createdAt: -1 }).lean();
};

export const getMyToys = (user) =>
  Toys.find({ owner: user._id }).populate(populateToy).sort({ createdAt: -1 }).lean();

export const getToy = async (id, user) => {
  checkId(id);
  const toy = await Toys.findById(id).populate(populateToy).lean();
  if (!toy) throw { status: 404, message: 'Không tìm thấy đồ chơi!' };
  const canManage = user && (user.role === 'admin' || String(toy.owner?._id) === String(user._id));
  if (
    !canManage &&
    (toy.approvalStatus !== 'approved' || toy.status === 'hidden' || toy.owner?.status !== 'active')
  ) {
    throw { status: 404, message: 'Đồ chơi này chưa được hiển thị!' };
  }
  return toy;
};

async function getOwnedToy(id, user) {
  checkId(id);
  const toy = await Toys.findOne({ _id: id, owner: user._id });
  if (!toy) throw { status: 404, message: 'Không tìm thấy đồ chơi của bạn!' };
  if (toy.currentLoan)
    throw { status: 409, message: 'Đồ chơi đang được giữ chỗ hoặc đang cho mượn!' };
  return toy;
}

export const saveToy = async (id, data, user) => {
  const name = requiredText(data.name, 'tên đồ chơi');
  const description = requiredText(data.description, 'mô tả');
  checkId(data.category);
  if (!(await Categories.exists({ _id: data.category, active: true })))
    throw { status: 400, message: 'Danh mục không tồn tại hoặc đã ngừng sử dụng!' };
  if (!['new', 'good', 'worn'].includes(data.condition))
    throw { status: 400, message: 'Tình trạng đồ chơi không hợp lệ!' };
  const images = data.images ?? [];
  if (!Array.isArray(images) || images.length < 1) {
    throw { status: 400, message: 'Vui lòng tải lên ít nhất 1 ảnh đồ chơi!' };
  }
  if (
    images.length > 4 ||
    images.some(
      (image) =>
        typeof image !== 'string' ||
        !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(image) ||
        image.length > 4200000,
    )
  ) {
    throw { status: 400, message: 'Chọn tối đa 4 ảnh JPG, PNG hoặc WEBP, mỗi ảnh tối đa 3 MB!' };
  }
  const toy = id ? await getOwnedToy(id, user) : new Toys({ owner: user._id });
  toy.name = name;
  toy.description = description;
  toy.category = data.category;
  toy.condition = data.condition;
  toy.images = images;
  toy.approvalStatus = 'pending';
  toy.reviewReason = '';
  toy.reviewedBy = null;
  toy.reviewedAt = null;
  await toy.save();
  return getToy(String(toy._id), user);
};

export const setToyVisibility = async (id, data, user) => {
  if (typeof data.hidden !== 'boolean')
    throw { status: 400, message: 'Trạng thái hiển thị không hợp lệ!' };
  const toy = await getOwnedToy(id, user);
  toy.status = data.hidden ? 'hidden' : 'available';
  await toy.save();
  return getToy(id, user);
};

export const deleteToy = async (id, user) => {
  const toy = await getOwnedToy(id, user);
  if (await BorrowRequests.exists({ toy: id }))
    throw { status: 409, message: 'Đồ chơi đã có yêu cầu mượn. Hãy tạm ẩn để giữ lịch sử.' };
  const deleted = await Toys.deleteOne({ _id: toy._id, __v: toy.__v, currentLoan: null });
  if (!deleted.deletedCount)
    throw { status: 409, message: 'Đồ chơi vừa thay đổi. Vui lòng tải lại!' };
  return null;
};

export const getModerationToys = (query) => {
  const filter = {};
  if (query.status && query.status !== 'all') filter.approvalStatus = query.status;
  return Toys.find(filter).populate(populateToy).sort({ createdAt: -1 }).lean();
};

export const reviewToy = async (id, data, user) => {
  checkId(id);
  if (!['approved', 'rejected', 'hidden'].includes(data.status))
    throw { status: 400, message: 'Kết quả duyệt không hợp lệ!' };
  const toy = await Toys.findById(id);
  if (!toy) throw { status: 404, message: 'Không tìm thấy đồ chơi!' };
  if (data.status !== 'hidden' && toy.approvalStatus !== 'pending')
    throw { status: 409, message: 'Bài đăng đã được xử lý. Vui lòng tải lại!' };
  toy.reviewReason = data.status === 'approved' ? '' : requiredText(data.reason, 'lý do');
  toy.approvalStatus = data.status;
  toy.reviewedBy = user._id;
  toy.reviewedAt = new Date();
  await toy.save();
  return getToy(id, user);
};
