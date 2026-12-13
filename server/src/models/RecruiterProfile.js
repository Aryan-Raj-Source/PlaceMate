import mongoose from 'mongoose';

const recruiterProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  companyName: { type: String, required: true, trim: true, maxlength: 120 },
  contactName: { type: String, trim: true, maxlength: 100 },
  phone: { type: String, trim: true, maxlength: 30 },
}, { timestamps: true });

export const RecruiterProfile = mongoose.model('RecruiterProfile', recruiterProfileSchema);
