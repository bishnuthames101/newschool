import mongoose from 'mongoose';

export interface IEvent {
  title: string;
  date: string;
  category: string;
  image: string;
  description: string;
  highlights?: string[];
  photos?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

const EventSchema = new mongoose.Schema<IEvent>(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
    },
    date: {
      type: String,
      required: [true, 'Event date is required'],
    },
    category: {
      type: String,
      required: [true, 'Event category is required'],
      enum: ['Academic', 'Sports', 'Cultural', 'Social', 'Other'],
    },
    image: {
      type: String,
      required: [true, 'Event image URL is required'],
    },
    description: {
      type: String,
      required: [true, 'Event description is required'],
    },
    highlights: {
      type: [String],
      default: [],
    },
    photos: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Event || mongoose.model<IEvent>('Event', EventSchema);
