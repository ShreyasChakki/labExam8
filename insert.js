const mongoose = require("mongoose");
const Product = require("./Product");

async function run() {
  await mongoose.connect("mongodb://127.0.0.1:27017/shop");
  await Product.create({ name: "Laptop", price: 1000 });
  await mongoose.disconnect();
}

run();
