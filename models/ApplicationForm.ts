import mongoose from 'mongoose';

export interface IApplicationForm {
  studentName: string;
  parentName: string;
  email: string;
  phone: string;
  grade: string;
  dob: string;
  address: string;
  status?: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  createdAt?: Date;
  updatedAt?: Date;
}

const ApplicationFormSchema = new mongoose.Schema<IApplicationForm>(
  {
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
    },
    parentName: {
      type: String,
      required: [true, 'Parent name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    grade: {
      type: String,
      required: [true, 'Grade is required'],
    },
    dob: {
      type: String,
      required: [true, 'Date of birth is required'],
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'accepted', 'rejected'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.ApplicationForm || mongoose.model<IApplicationForm>('ApplicationForm', ApplicationFormSchema);
