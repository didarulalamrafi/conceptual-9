const express = require("express");
require("dotenv").config();

const app = express();
const port = 5000;

app.get("/", (req, res) => {
  res.send("Hi! I am Rafi");
});

// const products = [
//   {
//     id: 1,
//     name: "Didarul",
//     age: 23,
//   },
//   {
//     id: 2,
//     name: "Alam",
//     age: 3,
//   },
//   {
//     id: 3,
//     name: "Rafi",
//     age: 13,
//   },
// ];

// app.get("/products", (req, res) => {
//   res.send(products);
// });

// conceptual-9
// aAakhZiTNAKRgdnv

const { MongoClient, ServerApiVersion } = require("mongodb");
const uri = process.env.MONGODB_URI;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!",
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();s
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
