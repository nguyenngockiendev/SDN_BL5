import Toys from '../../models/Toys.js';
import BorrowRequests from '../../models/BorrowRequests.js';
import {
  checkId,
  requiredText,
  optionalText,
  checkDueDate,
  today,
} from '../../shared/utils/validation.js';

const populateLoan = [
  { path: 'toy', populate: { path: 'category', select: 'name' } },
  { path: 'owner', select: 'fullName email phone contactDetails' },
  { path: 'borrower', select: 'fullName email phone contactDetails' },
];

function addOverdue(loan) {
  return {
    ...loan,
    isOverdue: ['borrowing', 'return_requested'].includes(loan.status) && loan.dueDate < today(),
  };
}

export const getLoans = async (view, user) => {
  let filter;
  if (view === 'borrowing') filter = { borrower: user._id };
  if (view === 'requests') filter = { owner: user._id };
  if (view === 'lending')
    filter = {
      owner: user._id,
      status: { $in: ['reserved', 'borrowing', 'return_requested', 'returned'] },
    };
  if (view === 'history')
    filter = {
      $or: [{ owner: user._id }, { borrower: user._id }],
      status: { $in: ['returned', 'rejected', 'cancelled'] },
    };
  const loans = await BorrowRequests.find(filter)
    .populate(populateLoan)
    .sort({ updatedAt: -1 })
    .lean();
  return loans.map(addOverdue);
};

export const getLoan = async (id, user) => {
  checkId(id);
  const loan = await BorrowRequests.findOne({
    _id: id,
    $or: [{ owner: user._id }, { borrower: user._id }],
  })
    .populate(populateLoan)
    .lean();
  if (!loan) throw { status: 404, message: 'Không tìm thấy lượt mượn của bạn!' };
  return addOverdue(loan);
};

export const createBorrowRequest = async (data, user) => {
  checkId(data.toyId);
  const dueDate = checkDueDate(data.dueDate);
  const toy = await Toys.findOne({
    _id: data.toyId,
    status: 'available',
    approvalStatus: 'approved',
    currentLoan: null,
  }).populate('owner', 'status');
  if (!toy || toy.owner?.status !== 'active')
    throw { status: 409, message: 'Đồ chơi hiện không khả dụng!' };
  if (String(toy.owner._id) === String(user._id))
    throw { status: 400, message: 'Bạn không thể mượn đồ chơi của chính mình!' };
  if (await BorrowRequests.exists({ toy: toy._id, borrower: user._id, status: 'pending' }))
    throw { status: 409, message: 'Bạn đã có yêu cầu chờ duyệt cho món này!' };
  const loan = await BorrowRequests.create({
    toy: toy._id,
    owner: toy.owner._id,
    borrower: user._id,
    dueDate,
    note: optionalText(data.note),
  });
  return getLoan(String(loan._id), user);
};

export const approveBorrowRequest = async (id, user) => {
  checkId(id);
  const loan = await BorrowRequests.findOne({ _id: id, owner: user._id });
  if (!loan || loan.status !== 'pending')
    throw { status: 409, message: 'Yêu cầu không còn chờ bạn duyệt!' };
  checkDueDate(loan.dueDate);
  const toy = await Toys.findOneAndUpdate(
    {
      _id: loan.toy,
      owner: user._id,
      approvalStatus: 'approved',
      status: 'available',
      currentLoan: null,
    },
    { $set: { status: 'reserved', currentLoan: loan._id }, $inc: { __v: 1 } },
    { returnDocument: 'after' },
  );
  if (!toy) throw { status: 409, message: 'Đồ chơi đã được giữ chỗ hoặc không còn khả dụng!' };
  try {
    loan.status = 'reserved';
    loan.approvedAt = new Date();
    await loan.save();
  } catch (error) {
    await Toys.updateOne(
      { _id: toy._id, currentLoan: loan._id },
      { $set: { status: 'available', currentLoan: null }, $inc: { __v: 1 } },
    );
    throw error;
  }
  await BorrowRequests.updateMany(
    { toy: loan.toy, _id: { $ne: loan._id }, status: 'pending' },
    {
      $set: { status: 'rejected', rejectionReason: 'Đồ chơi đã được giữ cho người mượn khác.' },
      $inc: { __v: 1 },
    },
  );
  return getLoan(id, user);
};

export const rejectBorrowRequest = async (id, data, user) => {
  checkId(id);
  const reason = requiredText(data.reason, 'lý do từ chối');
  const loan = await BorrowRequests.findOneAndUpdate(
    { _id: id, owner: user._id, status: 'pending' },
    { $set: { status: 'rejected', rejectionReason: reason }, $inc: { __v: 1 } },
    { returnDocument: 'after' },
  );
  if (!loan) throw { status: 409, message: 'Yêu cầu không còn chờ bạn duyệt!' };
  return getLoan(id, user);
};

export const cancelBorrowRequest = async (id, user) => {
  checkId(id);
  const loan = await BorrowRequests.findOneAndUpdate(
    { _id: id, borrower: user._id, status: 'pending' },
    { $set: { status: 'cancelled' }, $inc: { __v: 1 } },
    { returnDocument: 'after' },
  );
  if (!loan) throw { status: 409, message: 'Chỉ được hủy yêu cầu của mình khi còn chờ duyệt!' };
  return getLoan(id, user);
};

export const handOverToy = async (id, user) => {
  checkId(id);
  const loan = await BorrowRequests.findOne({ _id: id, owner: user._id, status: 'reserved' });
  if (!loan) throw { status: 409, message: 'Lượt mượn chưa sẵn sàng để bàn giao!' };
  checkDueDate(loan.dueDate);
  const toy = await Toys.findOne({ _id: loan.toy, currentLoan: loan._id, status: 'reserved' });
  if (!toy) throw { status: 409, message: 'Đồ chơi không được giữ cho lượt mượn này!' };
  loan.status = 'borrowing';
  loan.handedOverAt = new Date();
  await loan.save();
  toy.status = 'borrowed';
  await toy.save();
  return getLoan(id, user);
};

export const requestReturn = async (id, user) => {
  checkId(id);
  const loan = await BorrowRequests.findOneAndUpdate(
    { _id: id, borrower: user._id, status: 'borrowing' },
    { $set: { status: 'return_requested', returnRequestedAt: new Date() }, $inc: { __v: 1 } },
    { returnDocument: 'after' },
  );
  if (!loan) throw { status: 409, message: 'Chỉ yêu cầu trả món đang mượn!' };
  return getLoan(id, user);
};

export const confirmReturn = async (id, data, user) => {
  checkId(id);
  if (!['good', 'damaged', 'missing'].includes(data.condition))
    throw { status: 400, message: 'Chọn tình trạng khi nhận lại!' };
  const note =
    data.condition === 'good'
      ? optionalText(data.note)
      : requiredText(data.note, 'ghi chú hỏng hoặc thiếu');
  const loan = await BorrowRequests.findOne({
    _id: id,
    owner: user._id,
    status: 'return_requested',
  });
  if (!loan) throw { status: 409, message: 'Lượt mượn chưa có yêu cầu trả!' };
  const toy = await Toys.findOne({ _id: loan.toy, currentLoan: loan._id, status: 'borrowed' });
  if (!toy) throw { status: 409, message: 'Đồ chơi không thuộc lượt mượn này!' };
  loan.status = 'returned';
  loan.returnedAt = new Date();
  loan.returnCondition = data.condition;
  loan.returnNote = note;
  await loan.save();
  toy.status = data.condition === 'good' ? 'available' : 'hidden';
  toy.currentLoan = null;
  await toy.save();
  return getLoan(id, user);
};
