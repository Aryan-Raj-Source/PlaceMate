import mongoose from 'mongoose';

const eligibilitySchema = new mongoose.Schema({
  minCgpa: { type: Number, required: true, min: 0, max: 10, default: 0 },
  branches: { type: [String], default: [] },
  graduationYears: { type: [Number], default: [] },
}, { _id: false });

const jobDriveSchema = new mongoose.Schema({
  recruiterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  companyName: { type: String, required: true, trim: true },
  title: { type: String, required: true, trim: true, maxlength: 140 },
  description: { type: String, required: true, trim: true, maxlength: 10000 },
  location: { type: String, trim: true, maxlength: 160 },
  packageLpa: { type: Number, min: 0 },
  eligibility: { type: eligibilitySchema, required: true },
  applicationOpensAt: { type: Date },
  applicationDeadline: { type: Date, required: true },
  status: { type: String, enum: ['draft', 'open', 'closed'], default: 'draft', index: true },
}, { timestamps: true });

jobDriveSchema.index({ status: 1, applicationDeadline: 1 });
export const JobDrive = mongoose.model('JobDrive', jobDriveSchema);
