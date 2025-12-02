import mongoose from 'mongoose';

export interface IContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
  status?: 'unread' | 'read' | 'replied';
  createdAt?: Date;
  updatedAt?: Date;
}

const ContactFormSchema = new mongoose.Schema<IContactForm>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
    },
    subject: {
      type: String,
      required: [true, 'Subject is required'],
      trim: true,
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['unread', 'read', 'replied'],
      default: 'unread',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.ContactForm || mongoose.model<IContactForm>('ContactForm', ContactFormSchema);
