import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: false
  },

  producerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Producer",
    required: false
  },

  rating: {
    type: Number,
    min: 1,
    max: 5,
    required: true
  },

  comment: {
    type: String,
  }
  
}, { timestamps: true });

export default mongoose.model("Review", reviewSchema);
