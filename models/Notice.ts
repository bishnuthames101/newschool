import mongoose from 'mongoose';

export interface INotice {
  title: string;
  date: string;
  category: string;
  description: string;
  priority: 'normal' | 'important' | 'urgent';
  attachment?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const NoticeSchema = new mongoose.Schema<INotice>(
  {
    title: {
      type: String,
      required: [true, 'Notice title is required'],
      trim: true,
    },
    date: {
      type: String,
      required: [true, 'Notice date is required'],
    },
    category: {
      type: String,
      required: [true, 'Notice category is required'],
      enum: ['General', 'Academic', 'Exam', 'Event', 'Holiday', 'Fee', 'Important'],
    },
    description: {
      type: String,
      required: [true, 'Notice description is required'],
    },
    priority: {
      type: String,
      enum: ['normal', 'important', 'urgent'],
      default: 'normal',
    },
    attachment: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Notice || mongoose.model<INotice>('Notice', NoticeSchema);
