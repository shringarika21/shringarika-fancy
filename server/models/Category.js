import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Category name is required'],
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    image: {
      type: String,
      default: '/images/category-placeholder.jpg',
    },
    description: {
      type: String,
      trim: true,
    },
    itemCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Slugify before saving
categorySchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = this.name.split(' ').join('-').toLowerCase();
  }
  next();
});

const Category = mongoose.model('Category', categorySchema);

export default Category;
