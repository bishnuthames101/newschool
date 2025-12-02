import mongoose from 'mongoose';

export interface IGalleryImage {
  imageUrl: string;
  caption: string;
  category: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const GalleryImageSchema = new mongoose.Schema<IGalleryImage>(
  {
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
    },
    caption: {
      type: String,
      required: [true, 'Image caption is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Image category is required'],
      enum: ['Campus', 'Events', 'Sports', 'Cultural', 'Academic', 'Other'],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.GalleryImage || mongoose.model<IGalleryImage>('GalleryImage', GalleryImageSchema);
