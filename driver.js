const { MongoClient } = require("mongodb");

const client = new MongoClient("mongodb://127.0.0.1:27017");

async function run() {
  await client.connect();
  const db = client.db("shop");
  const products = db.collection("products");

  await products.insertOne({ name: "Phone", price: 500 });

  const allProducts = await products.find().toArray();
  console.log(allProducts);

  await products.updateOne({ name: "Phone" }, { $set: { price: 550 } });

  await products.deleteOne({ name: "Phone" });

  await client.close();
}

run();
