import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  items: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
      },
      quantity: {
        type: Number,
        required: true
      },
      price: {
        type: Number,
        required: true
      }
    }
  ],

  total: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    enum: ["en_attente", "en_preparation", "expediee", "livree", "annulee"],
    default: "en_attente"
  },

  paymentMethod: {
    type: String,
    default: "cash"
  },

  deliveryAddress: {
    type: String,
    required: true
  }

}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
