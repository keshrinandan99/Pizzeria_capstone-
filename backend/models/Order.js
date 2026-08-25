import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  pizzaId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
});

const orderIngredientSchema = new mongoose.Schema({
  ingredientId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
});

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  pincode: { type: String, required: true },
});

const orderSchema = new mongoose.Schema(
  {
    customer: { type: customerSchema, required: true },
    items: { type: [orderItemSchema], required: true },
    ingredients: [orderIngredientSchema],
    ingredientsTotal: { type: Number, default: 0 },
    total: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
