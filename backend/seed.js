import mongoose from "mongoose";
import Item from "./models/Item.js";

const MONGO_URI = "mongodb+srv://meetagund_db_user:GMst6JkKxWHStfq7@cluster0.echkh4p.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));

const products = [
  { name: "Headphones", price: 2999, category: "Electronics", imageUrl: "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D" },
  { name: "Smartphone", price: 15000, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c21hcnRwaG9uZXxlbnwwfHwwfHx8MA%3D%3D" },
  { name: "T-Shirt", price: 499, category: "Clothing", imageUrl: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fHQlMjBzaGlydCUyMG1vY2t1cHxlbnwwfHwwfHx8MA%3D%3D" },
  { name: "Laptop", price: 50000, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fGxhcHRvcHxlbnwwfHwwfHx8MA%3D%3D" },
  { name: "Shoes", price: 1200, category: "Footwear", imageUrl: "https://media.istockphoto.com/id/2029879472/photo/a-pair-of-modern-running-sneakers-isolated-on-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=nEPDT4JPT7Iezxua_9WGc2dM5NtsyhVCo5eIqnWTCGA=" },
  { name: "Watch", price: 2500, category: "Accessories", imageUrl: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d2F0Y2h8ZW58MHx8MHx8fDA%3D" },
  { name: "Bag", price: 1500, category: "Accessories", imageUrl: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YmFnfGVufDB8fDB8fHww" },
  { name: "Jeans", price: 999, category: "Clothing", imageUrl: "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGplYW5zfGVufDB8fDB8fHww" },
  { name: "Sunglasses", price: 800, category: "Accessories", imageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3VuZ2xhc3Nlc3xlbnwwfHwwfHx8MA%3D%3D" },
  { name: "Jacket", price: 2000, category: "Clothing", imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8amFja2V0fGVufDB8fDB8fHww" }
];

Item.insertMany(products)
  .then(() => {
    console.log("Products added");
    mongoose.connection.close();
  })
  .catch(err => console.log("Error inserting products:", err));
