import mongoose from "mongoose";

const ingredientSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  tname: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
});

export default mongoose.model("Ingredient", ingredientSchema);
