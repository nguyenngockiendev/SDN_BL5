import mongoose from 'mongoose';
const borrowRequestSchema = new mongoose.Schema(
  {
    toy: { type: mongoose.Schema.Types.ObjectId, ref: 'Toy', required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    borrower: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    dueDate: { type: String, required: true },
    note: { type: String, default: '', trim: true },
    status: {
      type: String,
      enum: [
        'pending',
        'reserved',
        'borrowing',
        'return_requested',
        'returned',
        'rejected',
        'cancelled',
      ],
      default: 'pending',
    },
    rejectionReason: { type: String, default: '' },
    approvedAt: { type: Date, default: null },
    handedOverAt: { type: Date, default: null },
    returnRequestedAt: { type: Date, default: null },
    returnedAt: { type: Date, default: null },
    returnCondition: { type: String, enum: ['', 'good', 'damaged', 'missing'], default: '' },
    returnNote: { type: String, default: '' },
  },
  { timestamps: true, optimisticConcurrency: true },
);
borrowRequestSchema.index(
  { toy: 1, borrower: 1 },
  { unique: true, partialFilterExpression: { status: 'pending' } },
);
export default mongoose.model('BorrowRequest', borrowRequestSchema);
