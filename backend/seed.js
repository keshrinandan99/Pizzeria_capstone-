import mongoose from 'mongoose'
import "dotenv/config";
import { toppingsData } from './data/toppingsData.js';
import { pizzaData } from './data/pizzaData.js';

import Ingredient from './models/Ingredient.js';
import Product from './models/Product.js';


async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  await Ingredient.deleteMany({});
  await Product.deleteMany({});

  
  const toppingDocs = await Ingredient.insertMany(
    toppingsData.map((t) => ({
      id: t.id,
      tname: t.tname,
      price: t.price,
      image: t.image,
    }))
  );

 
  const toppingByName = {};
  toppingDocs.forEach((t) => {
    toppingByName[t.tname.trim().toLowerCase()] = t._id;
  });

  
  for (const p of pizzaData) {
    const toppingIds = p.topping
      .map((t) => toppingByName[t.tname.trim().toLowerCase()])
      .filter(Boolean); 

    await Product.create({
      id: p.id,
      type: p.type,
      price: Number(p.price),
      name: p.name,
      image: p.image,
      description: p.description,
      ingredients: p.ingredients,
      toppings: toppingIds,
    });
  }

  console.log("Seed complete");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});