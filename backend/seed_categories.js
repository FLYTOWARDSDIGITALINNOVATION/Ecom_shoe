const mongoose = require("mongoose");
require("dotenv").config();
const connectDB = require("./db");

const categorySchema = new mongoose.Schema({
  name: { type: String, unique: true },
});
const Category = mongoose.model("Category", categorySchema);

const categories = [
  { name: "Ankle Socks" },
  { name: "Full Length Socks" },
  { name: "Knee Length Socks" },
  { name: "Medical Socks" },
  { name: "Printing Socks" },
  { name: "Footi Socks" },
  { name: "Compression & Cups" },
];

connectDB()
  .then(async () => {
    console.log("MongoDB Connected");
    try {
      await Category.deleteMany({});
      console.log("Cleared existing categories");

      const created = await Category.insertMany(categories);
      console.log(`Created ${created.length} categories`);
    } catch (err) {
      console.error(err);
    } finally {
      mongoose.disconnect();
    }
  })
  .catch((err) => console.log(err));
