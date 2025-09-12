import mongoose from "mongoose";
import Item from "./models/Item.js";

const MONGO_URI = "mongodb://127.0.0.1:27017/ecommerceDB";

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));

const products = [
  { name: "Headphones", price: 2999, category: "Electronics", imageUrl: "https://i.ibb.co/F8VhbYx/headphones.jpg" },
  { name: "Smartphone", price: 15000, category: "Electronics", imageUrl: "https://i.ibb.co/Z6YkF0L/smartphone.jpg" },
  { name: "T-Shirt", price: 499, category: "Clothing", imageUrl: "https://i.ibb.co/1Lq5XzQ/tshirt.jpg" },
  { name: "Laptop", price: 50000, category: "Electronics", imageUrl: "https://i.ibb.co/xgT2Rbb/laptop.jpg" },
  { name: "Shoes", price: 1200, category: "Footwear", imageUrl: "https://i.ibb.co/6RcbvQp/shoes.jpg" },
  { name: "Watch", price: 2500, category: "Accessories", imageUrl: "https://i.ibb.co/pwq3XbR/watch.jpg" },
  { name: "Bag", price: 1500, category: "Accessories", imageUrl: "https://i.ibb.co/BfC2b8B/bag.jpg" },
  { name: "Jeans", price: 999, category: "Clothing", imageUrl: "https://i.ibb.co/0Q9bZ7H/jeans.jpg" },
  { name: "Sunglasses", price: 800, category: "Accessories", imageUrl: "https://i.ibb.co/4Zj6hXx/sunglasses.jpg" },
  { name: "Jacket", price: 2000, category: "Clothing", imageUrl: "https://i.ibb.co/9qYf7wT/jacket.jpg" }
];

Item.insertMany(products)
  .then(() => {
    console.log("Products added");
    mongoose.connection.close();
  })
  .catch(err => console.log("Error inserting products:", err));
