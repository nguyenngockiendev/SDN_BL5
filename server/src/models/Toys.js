import mongoose from 'mongoose';
const toySchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    condition: { type: String, enum: ['new', 'good', 'worn'], default: 'good' },
    images: [{ type: String }],
    approvalStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'hidden'],
      default: 'pending',
    },
    reviewReason: { type: String, default: '' },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    reviewedAt: { type: Date, default: null },
    status: {
      type: String,
      enum: ['available', 'reserved', 'borrowed', 'hidden'],
      default: 'available',
    },
    currentLoan: { type: mongoose.Schema.Types.ObjectId, ref: 'BorrowRequest', default: null },
  },
  { timestamps: true, optimisticConcurrency: true },
);
export default mongoose.model('Toy', toySchema);
