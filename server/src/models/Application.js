import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  driveId: { type: mongoose.Schema.Types.ObjectId, ref: 'JobDrive', required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'StudentProfile', required: true },
  status: {
    type: String,
    enum: ['applied', 'screening', 'interview', 'offer', 'rejected', 'withdrawn'],
    default: 'applied',
  },
  eligibilitySnapshot: {
    cgpa: { type: Number, required: true },
    branch: { type: String, required: true },
    graduationYear: { type: Number, required: true },
    criteria: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  statusUpdatedAt: { type: Date, default: Date.now },
}, { timestamps: true });

applicationSchema.index({ driveId: 1, studentId: 1 }, { unique: true });
applicationSchema.index({ studentId: 1, createdAt: -1 });
export const Application = mongoose.model('Application', applicationSchema);
