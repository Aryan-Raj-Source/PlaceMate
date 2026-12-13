import mongoose from 'mongoose';

const studentProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  studentId: { type: String, required: true, unique: true, trim: true, uppercase: true, maxlength: 40 },
  branch: { type: String, required: true, trim: true, maxlength: 80 },
  graduationYear: { type: Number, required: true, min: 2000, max: 2100 },
  cgpa: { type: Number, required: true, min: 0, max: 10 },
}, { timestamps: true });

studentProfileSchema.index({ branch: 1, graduationYear: 1 });
export const StudentProfile = mongoose.model('StudentProfile', studentProfileSchema);
