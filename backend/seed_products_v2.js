const mongoose = require("mongoose");
require("dotenv").config();
const connectDB = require("./db");

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  description: String,
  image: String,
  images: [String],
  discountPercent: { type: Number, default: 0 },
  averageRating: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },
  tag: String,
  features: [String],
  discountStart: Date,
  discountEnd: Date,
  isNewArrival: { type: Boolean, default: false }
});

const Product = mongoose.model("Product", productSchema);

const products = [
  {
    name: "Hero Socks - Knee Length",
    category: "Knee Length Socks",
    price: 150,
    description: "Knee-length Highgrip Hero Socks engineered for extended coverage, firm calf support, and reliable non-skid traction.",
    image: "/uploads/thigh_high_socks_full.jpg",
    images: ["/uploads/thigh_high_socks_full.jpg"],
    features: [
      "Knee-length athletic & studio coverage",
      "Anti-slip silicone sole traction",
      "Breathable stretch-knit construction"
    ],
    isNewArrival: false
  },
  {
    name: "Ankle Socks - Half Terry",
    category: "Ankle Socks",
    price: 160,
    description: "Half-terry cushioned ankle grip socks combining lightweight breathability on top with plush underfoot comfort and high-traction grip.",
    image: "/uploads/ankle_grip_socks.jpg",
    images: ["/uploads/ankle_grip_socks.jpg"],
    features: [
      "Half-terry cushioned footbed",
      "Low-cut ankle fit with heel tab",
      "Non-skid silicone grip pads"
    ],
    isNewArrival: false
  },
  {
    name: "Leg Cup",
    category: "Compression & Cups",
    price: 160,
    description: "Supportive Highgrip Leg Cup sleeve designed to stabilize calf muscles, reduce fatigue, and stay comfortably in place during movement.",
    image: "/uploads/compression_sleeves_new.jpg",
    images: ["/uploads/compression_sleeves_new.jpg"],
    features: [
      "Targeted calf & shin compression",
      "Moisture-wicking breathable knit",
      "Secure non-slip cuff"
    ],
    isNewArrival: false
  },
  {
    name: "Hand Cup",
    category: "Compression & Cups",
    price: 160,
    description: "Flexible Highgrip Hand Cup designed for comfortable wrist and forearm support with breathable compression knit.",
    image: "/uploads/sock3.jpg",
    images: ["/uploads/sock3.jpg"],
    features: [
      "Ergonomic stretch compression fit",
      "Soft breathable cotton-blend yarn",
      "Ideal for sports & active support"
    ],
    isNewArrival: false
  },
  {
    name: "High Grip - Printing",
    category: "Printing Socks",
    price: 150,
    description: "Custom-printed Highgrip socks featuring high-density anti-slip silicone grip patterns for studio, trampoline, and active play.",
    image: "/uploads/trampoline_socks.jpg",
    images: ["/uploads/trampoline_socks.jpg"],
    features: [
      "Custom printed silicone grip sole",
      "Snug elastic arch support",
      "Durable wash-resistant print"
    ],
    isNewArrival: false
  },
  {
    name: "Footi Socks",
    category: "Footi Socks",
    price: 160,
    description: "Low-profile Footi Socks built for everyday indoor comfort and discreet anti-skid floor grip.",
    image: "/uploads/sock2.jpg",
    images: ["/uploads/sock2.jpg"],
    features: [
      "Low-profile no-show comfort",
      "Silicone anti-slip traction",
      "Soft breathable knit"
    ],
    isNewArrival: false
  },
  {
    name: "Medical Socks - Printing",
    category: "Medical Socks",
    price: 250,
    description: "Medical-grade printed grip socks engineered for hospital, recovery, and senior care with full-sole slip resistance.",
    image: "/uploads/sock5.jpg",
    images: ["/uploads/sock5.jpg"],
    features: [
      "High-visibility medical-grade grip",
      "Gentle non-binding cuff",
      "Breathable hygienic fabric"
    ],
    isNewArrival: false
  },
  {
    name: "Full Length Socks",
    category: "Full Length Socks",
    price: 160,
    description: "Classic full-length Highgrip socks offering full lower-leg coverage, smooth fit, and dependable grip traction.",
    image: "/uploads/sock4.jpg",
    images: ["/uploads/sock4.jpg"],
    features: [
      "Full crew-length coverage",
      "Ribbed stay-up cuff",
      "All-day breathable comfort"
    ],
    isNewArrival: false
  },
  {
    name: "Ankle Socks",
    category: "Ankle Socks",
    price: 100,
    description: "Lightweight everyday Ankle Socks designed for cool breathability, snug arch support, and reliable grip.",
    image: "/uploads/sock1.jpg",
    images: ["/uploads/sock1.jpg"],
    features: [
      "Lightweight everyday ankle cut",
      "Breathable cotton-rich yarn",
      "Anti-skid sole traction"
    ],
    isNewArrival: false
  },
  {
    name: "Full Length Socks - Half Terry",
    category: "Full Length Socks",
    price: 150,
    description: "Full-length socks with half-terry sole cushioning for extra shock absorption and breathable upper ventilation.",
    image: "/uploads/sock4.jpg",
    images: ["/uploads/sock4.jpg"],
    features: [
      "Half-terry padded sole",
      "Full-length ribbed shaft",
      "High-traction grip base"
    ],
    isNewArrival: false
  },
  {
    name: "Ankle Socks - Full Terry",
    category: "Ankle Socks",
    price: 150,
    description: "Full-terry cushioned ankle socks delivering plush 360-degree comfort, sweat absorption, and steady grip.",
    image: "/uploads/ankle_grip_socks.jpg",
    images: ["/uploads/ankle_grip_socks.jpg"],
    features: [
      "Full-terry interior cushioning",
      "Ankle-height athletic cut",
      "Non-slip silicone grip"
    ],
    isNewArrival: false
  },
  {
    name: "Full Length Socks - Full Terry",
    category: "Full Length Socks",
    price: 200,
    description: "Heavy-duty full-length, full-terry Highgrip socks crafted for maximum cushioning, warmth, and slip-free stability.",
    image: "/uploads/thigh_high_socks_full.jpg",
    images: ["/uploads/thigh_high_socks_full.jpg"],
    features: [
      "Full-terry maximum cushioning",
      "Full-length leg support",
      "Premium silicone grip traction"
    ],
    isNewArrival: false
  }
];

connectDB()
  .then(async () => {
    console.log("MongoDB Connected");
    try {
      await Product.deleteMany({});
      console.log("Cleared existing products");

      const created = await Product.insertMany(products);
      console.log(`Created ${created.length} products`);
    } catch (err) {
      console.error(err);
    } finally {
      mongoose.disconnect();
    }
  })
  .catch((err) => console.log(err));
