import Categories from '../../models/Categories.js';
import Toys from '../../models/Toys.js';
import { checkId, requiredText, optionalText } from '../../shared/utils/validation.js';

export const getCategories = (includeInactive = false) =>
  Categories.find(includeInactive ? {} : { active: true })
    .sort({ name: 1 })
    .lean();

export const saveCategory = async (id, data) => {
  const name = requiredText(data.name, 'tên danh mục');
  if (id) checkId(id);
  const duplicate = await Categories.findOne({
    name,
    ...(id ? { _id: { $ne: id } } : {}),
  }).collation({ locale: 'vi', strength: 2 });
  if (duplicate) throw { status: 409, message: 'Tên danh mục đã tồn tại!' };
  let category = id ? await Categories.findById(id) : new Categories();
  if (!category) throw { status: 404, message: 'Không tìm thấy danh mục!' };
  category.name = name;
  category.description = optionalText(data.description);
  if (typeof data.active === 'boolean') category.active = data.active;
  await category.save();
  return category;
};

export const deleteCategory = async (id) => {
  checkId(id);
  if (await Toys.exists({ category: id }))
    throw {
      status: 409,
      message: 'Danh mục đang có đồ chơi. Bạn có thể ngừng sử dụng danh mục này.',
    };
  const category = await Categories.findByIdAndDelete(id);
  if (!category) throw { status: 404, message: 'Không tìm thấy danh mục!' };
  return null;
};
