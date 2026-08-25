import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

import productRoutes from "./routes/products.js";
import ingredientRoutes from "./routes/ingredients.js";
import orderRoutes from "./routes/orders.js";

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


app.use("/api/products", productRoutes);
app.use("/api/ingredients", ingredientRoutes);
app.use("/api/orders", orderRoutes);


app.get("/", (_req, res) => {
  res.json({ status: "Pizzeria API is running " });
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
