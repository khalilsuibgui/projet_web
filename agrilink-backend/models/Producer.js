import mongoose from "mongoose";

const producerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",   // producteur = un user
    required: true
  },

  name: {
    type: String,
    required: true
  },

  type: {
    type: String,
    enum: ["agriculteur", "éleveur", "coopérative"],
    default: "agriculteur"
  },

  location: {
    type: String,
    required: true
  },

  phone: {
    type: String,
  },

  email: {
    type: String,
  },

  image: {
    type: String,
    default: "/default-producer.jpg"
  },

  description: {
    type: String,
  }

}, { timestamps: true });

export default mongoose.model("Producer", producerSchema);
