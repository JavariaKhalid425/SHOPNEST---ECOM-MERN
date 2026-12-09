require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Order = require("./model/Order");
const Product = require("./model/Product");
const User = require("./model/User");
const connectDB = require("./config/db");

const products = [
  {
    name: "Chronograph Noir Edition",
    description: "Matte black chronograph wristwatch with brushed rose-gold bezel and textured alligator leather strap.",
    price: 249.00,
    category: "Luxury",
    stock: 15,
    imageURL: ["/watch1.png"],
    rating: 4.9,
    numReviews: 32
  },
  {
    name: "Apex Smart Watch Pro",
    description: "Sleek matte black titanium smartwatch with curved AMOLED display and glowing orange chronograph dials.",
    price: 199.00,
    category: "Smartwatches",
    stock: 25,
    imageURL: ["/watch2.png"],
    rating: 4.8,
    numReviews: 41
  },
  {
    name: "Aurelia Rose-Gold Pearl",
    description: "Elegant women's timepiece with a slender champagne rose-gold mesh bracelet and mother-of-pearl dial.",
    price: 229.00,
    category: "Women",
    stock: 18,
    imageURL: ["/watch3.png"],
    rating: 4.9,
    numReviews: 27
  },
  {
    name: "Emerald Sovereign Steel",
    description: "Classic brushed stainless steel link watch featuring a deep emerald green sunburst dial.",
    price: 279.00,
    category: "Classic",
    stock: 12,
    imageURL: ["/watch4.png"],
    rating: 4.7,
    numReviews: 19
  },
  {
    name: "Verve Square Minimalist",
    description: "Chic rectangular gold-case dress watch with an ivory cream dial and soft tan leather strap.",
    price: 169.00,
    category: "Minimalist",
    stock: 22,
    imageURL: ["/watch5.png"],
    rating: 4.6,
    numReviews: 15
  },
  {
    name: "Celestia Midnight Star",
    description: "Luxury women's dress watch with a polished silver bracelet and deep midnight blue starry dial.",
    price: 219.00,
    category: "Women",
    stock: 14,
    imageURL: ["/watch6.png"],
    rating: 4.8,
    numReviews: 24
  },
  {
    name: "Lumina White Ceramic",
    description: "High-end white ceramic chronograph with a polished rose-gold bezel and scratch-resistant sapphire glass.",
    price: 289.00,
    category: "Luxury",
    stock: 10,
    imageURL: ["/watch7.png"],
    rating: 4.9,
    numReviews: 29
  }
];

const demoUsers = [
  { name: "Demo Customer", email: "demo.customer@shopnest.test" },
  { name: "Maya Patel", email: "maya.patel@shopnest.test" },
  { name: "Javaria Khalid", email: "javariakhalid27@gmail.com" }
];

const demoOrders = [
  {
    id: "673d00000000000000000001",
    email: "demo.customer@shopnest.test",
    items: [
      { productName: "Chronograph Noir Edition", quantity: 1 },
      { productName: "Apex Smart Watch Pro", quantity: 1 }
    ],
    address: {
      fullName: "Demo Customer",
      street: "12 Market Street",
      city: "Lahore",
      postalCode: "54000",
      country: "Pakistan"
    },
    status: "shipped"
  },
  {
    id: "673d00000000000000000002",
    email: "demo.customer@shopnest.test",
    items: [{ productName: "Aurelia Rose-Gold Pearl", quantity: 1 }],
    address: {
      fullName: "Demo Customer",
      street: "12 Market Street",
      city: "Lahore",
      postalCode: "54000",
      country: "Pakistan"
    },
    status: "delivered"
  },
  {
    id: "673d00000000000000000003",
    email: "maya.patel@shopnest.test",
    items: [
      { productName: "Emerald Sovereign Steel", quantity: 1 },
      { productName: "Lumina White Ceramic", quantity: 2 }
    ],
    address: {
      fullName: "Maya Patel",
      street: "45 Garden Avenue",
      city: "Karachi",
      postalCode: "75500",
      country: "Pakistan"
    },
    status: "pending"
  }
];

const seedDatabase = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not set. Add it to backend/.env before seeding.");
  }

  await connectDB();

  await Product.deleteMany({ name: { $nin: products.map((p) => p.name) } });

  const productResult = await Product.bulkWrite(
    products.map((product) => ({
      updateOne: {
        filter: { name: product.name },
        update: { $set: product },
        upsert: true
      }
    }))
  );

  const demoPasswordHash = await bcrypt.hash("pass123", 10);
  const userResults = await Promise.all(
    demoUsers.map((user) =>
      User.updateOne(
        { email: user.email },
        {
          $set: {
            name: user.name,
            role: user.email === "javariakhalid27@gmail.com" ? "admin" : "user",
            verified: true,
            password: demoPasswordHash
          }
        },
        { upsert: true }
      )
    )
  );

  const userIds = new Map(
    (await User.find({ email: { $in: demoUsers.map((user) => user.email) } }).select("_id email"))
      .map((user) => [user.email, user._id])
  );
  const productIds = new Map(
    (await Product.find({ name: { $in: products.map((product) => product.name) } }).select("_id name"))
      .map((product) => [product.name, product._id])
  );

  let ordersAdded = 0;
  let ordersUnchanged = 0;

  for (const order of demoOrders) {
    const existingOrder = await Order.findById(order.id);
    if (existingOrder) {
      ordersUnchanged += 1;
      continue;
    }

    const items = order.items.map((item) => {
      const product = products.find((seedProduct) => seedProduct.name === item.productName);
      const productId = productIds.get(item.productName);
      if (!product || !productId) {
        throw new Error(`Cannot create demo order: product "${item.productName}" was not found.`);
      }

      return {
        productId,
        quantity: item.quantity,
        price: product.price
      };
    });

    const userId = userIds.get(order.email);
    if (!userId) {
      throw new Error(`Cannot create demo order: user "${order.email}" was not found.`);
    }

    await Order.create({
      _id: new mongoose.Types.ObjectId(order.id),
      user: userId,
      items,
      totalAmount: items.reduce((total, item) => total + item.price * item.quantity, 0),
      address: order.address,
      status: order.status
    });
    ordersAdded += 1;
  }

  const usersAdded = userResults.filter((result) => result.upsertedCount > 0).length;
  console.log(
    `Products: ${productResult.upsertedCount} added, ${productResult.modifiedCount} updated, ` +
      `${productResult.matchedCount - productResult.modifiedCount} unchanged.`
  );
  console.log(`Users: ${usersAdded} added, ${demoUsers.length - usersAdded} already existed.`);
  console.log(`Orders: ${ordersAdded} added, ${ordersUnchanged} already existed.`);
  console.log("Admin login: javariakhalid27@gmail.com / pass123");
};

seedDatabase()
  .catch((error) => {
    console.error("Product seed failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
