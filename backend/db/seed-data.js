import mongoose from 'mongoose'
import { Pizza } from './schemas/pizza.schema';
import { Toppings } from './schemas/toppings.schema';

import { pizzaData } from "../data/pizzaData";
import { toppingsData } from "../data/toppingsData";

async function seed() {
  await mongoose.connect(PROCESS.ENV.DB_URI);

  await Toppings.deleteMany({});
  await Pizza.deleteMany({});

  
  const toppingDocs = await Toppings.insertMany(
    toppingsData.map((t) => ({
      tid: t.id,
      tname: t.tname,
      price: t.price,
      image: t.image,
    }))
  );

  // NOTE: the "id" values in pizzaData.topping don't reliably match
  // toppingsData ids (e.g. id 106 is "Green olive" in one file but
  // "Jalapeno" in the other). Matching by name instead of id to be safe.
  const toppingByName = {};
  toppingDocs.forEach((t) => {
    toppingByName[t.tname.trim().toLowerCase()] = t._id;
  });

  // 2. Insert pizzas, linking toppings by ObjectId
  for (const p of pizzaData) {
    const toppingIds = p.topping
      .map((t) => toppingByName[t.tname.trim().toLowerCase()])
      .filter(Boolean); // drop any that didn't match

    await Pizza.create({
      pid: p.id,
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