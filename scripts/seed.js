const mongoose = require("mongoose");
const path = require("path");

// Load .env.local if present
try {
  require("dotenv").config({ path: path.resolve(process.cwd(), ".env.local") });
} catch (e) {
  // dotenv not strictly required if env vars are present
}

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/campusmart";

const ProductSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    price: Number,
    originalPrice: Number,
    category: String,
    condition: String,
    listingType: { type: String, default: "For Sale" },
    images: [String],
    sellerName: String,
    sellerEmail: String,
    sellerPhone: String,
    location: String,
    status: { type: String, default: "Available" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const FavoriteSchema = new mongoose.Schema({
  userEmail: String,
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  createdAt: { type: Date, default: Date.now },
});

const EnquirySchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  buyerName: String,
  buyerEmail: String,
  message: String,
  offerPrice: Number,
  status: { type: String, default: "Pending" },
  createdAt: { type: Date, default: Date.now },
});

const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);
const Favorite = mongoose.models.Favorite || mongoose.model("Favorite", FavoriteSchema);
const Enquiry = mongoose.models.Enquiry || mongoose.model("Enquiry", EnquirySchema);

const seedProducts = [
  {
    name: "Casio FX-991EX ClassWiz Scientific Calculator",
    description: "Original Casio FX-991EX scientific calculator with solar panel and 552 functions. Used for 2 semesters in Engineering Maths. Fully working with protective slide-on hard case.",
    price: 950,
    originalPrice: 1595,
    category: "Electronics",
    condition: "Like New",
    listingType: "For Sale",
    images: ["https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=800&q=80"],
    sellerName: "Zeel Kundariya",
    sellerEmail: "zeel@campus.edu",
    sellerPhone: "9876543210",
    location: "Hostel Block A, Room 304",
    status: "Available",
    isActive: true,
  },
  {
    name: "Higher Engineering Mathematics by B.S. Grewal (44th Edition)",
    description: "Standard syllabus reference book for B.Tech semesters 1 to 4. Clean pages with minimal pencil markings in calculus chapters. Binding is solid and no torn pages.",
    price: 420,
    originalPrice: 899,
    category: "Books",
    condition: "Good",
    listingType: "For Sale",
    images: ["https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80"],
    sellerName: "Rahul Sharma",
    sellerEmail: "rahul@campus.edu",
    sellerPhone: "9123456780",
    location: "Civil Dept, Campus Canteen",
    status: "Available",
    isActive: true,
  },
  {
    name: "Engineering Drawing Mini Drafter + Sheet Holder Tube",
    description: "Omega mini drafter with stainless steel rod clamps and dual 360 degree scales. Comes with a black expandable sheet holder container and clips. Essential for 1st year Engineering Graphics.",
    price: 350,
    originalPrice: 780,
    category: "Stationery",
    condition: "Good",
    listingType: "For Sale",
    images: ["https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80"],
    sellerName: "Ananya Patel",
    sellerEmail: "ananya@campus.edu",
    sellerPhone: "9988776655",
    location: "Girls Hostel 2, Gate",
    status: "Available",
    isActive: true,
  },
  {
    name: "Hero Sprint 26T Single Speed Campus Cycle",
    description: "Lightweight city bike in good riding condition. Smooth brakes, recently oiled chain, front mudguard, and includes a heavy-duty numbered cable lock. Perfect for commuting between hostels and lecture halls.",
    price: 2400,
    originalPrice: 5800,
    category: "Other",
    condition: "Fair",
    listingType: "For Sale",
    images: ["https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80"],
    sellerName: "Zeel Kundariya",
    sellerEmail: "zeel@campus.edu",
    sellerPhone: "9876543210",
    location: "Hostel Cycle Stand #3",
    status: "Available",
    isActive: true,
  },
  {
    name: "Ergonomic Mesh Study Chair with Lumbar Support",
    description: "Breathable high-back mesh office chair purchased for semester exams. Adjustable height cylinder and tilt-lock mechanism. Fits easily inside hostel rooms.",
    price: 1800,
    originalPrice: 4200,
    category: "Furniture",
    condition: "Good",
    listingType: "For Sale",
    images: ["https://images.unsplash.com/photo-1580481077195-c3a82145d875?auto=format&fit=crop&w=800&q=80"],
    sellerName: "Rahul Sharma",
    sellerEmail: "rahul@campus.edu",
    sellerPhone: "9123456780",
    location: "Block C, 2nd Floor",
    status: "Available",
    isActive: true,
  },
  {
    name: "Dell 24-inch Full HD IPS Monitor (HDMI/VGA)",
    description: "IPS display with 75Hz refresh rate and ultra-thin bezels. Ideal for dual-monitor coding setup and watching lectures. Comes with power adapter and HDMI cable.",
    price: 5400,
    originalPrice: 11500,
    category: "Electronics",
    condition: "Like New",
    listingType: "For Sale",
    images: ["https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80"],
    sellerName: "Zeel Kundariya",
    sellerEmail: "zeel@campus.edu",
    sellerPhone: "9876543210",
    location: "Hostel Block A",
    status: "Available",
    isActive: true,
  },
  {
    name: "White Lab Coat (Size L, Pure Cotton) + Safety Goggles",
    description: "Washed and ironed white laboratory coat with front pockets and college crest. Includes clear anti-splash eye safety goggles for Chemistry/Bio workshops.",
    price: 220,
    originalPrice: 550,
    category: "Stationery",
    condition: "Good",
    listingType: "For Sale",
    images: ["https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80"],
    sellerName: "Ananya Patel",
    sellerEmail: "ananya@campus.edu",
    sellerPhone: "9988776655",
    location: "Chemistry Lab Foyer",
    status: "Available",
    isActive: true,
  },
  {
    name: "Fundamentals of Database Systems by Elmasri & Navathe (7th Ed)",
    description: "Prescribed DBMS textbook for Computer Science and IT semesters. Covers relational algebra, SQL, normalization, and concurrency control. In mint condition.",
    price: 490,
    originalPrice: 920,
    category: "Books",
    condition: "Like New",
    listingType: "For Sale",
    images: ["https://images.unsplash.com/photo-1532012164546-f432f2e3dd45?auto=format&fit=crop&w=800&q=80"],
    sellerName: "Rahul Sharma",
    sellerEmail: "rahul@campus.edu",
    sellerPhone: "9123456780",
    location: "CS Dept Seminar Hall",
    status: "Available",
    isActive: true,
  },
  {
    name: "Compact 1.5L Electric Kettle for Noodles & Tea",
    description: "Stainless steel rapid heating electric kettle with auto shut-off. Perfect for late-night exam prep coffee and instant ramen in dorm rooms.",
    price: 390,
    originalPrice: 850,
    category: "Other",
    condition: "Good",
    listingType: "For Sale",
    images: ["https://images.unsplash.com/photo-1594213114663-d94db9b17125?auto=format&fit=crop&w=800&q=80"],
    sellerName: "Zeel Kundariya",
    sellerEmail: "zeel@campus.edu",
    sellerPhone: "9876543210",
    location: "Hostel Block A",
    status: "Available",
    isActive: true,
  },
  {
    name: "Wooden Bedside Study Table / Laptop Desk",
    description: "Foldable engineered wood laptop table with cup holder and tablet slot. Can be used on the bed or dorm floor. Folds flat for compact storage.",
    price: 290,
    originalPrice: 700,
    category: "Furniture",
    condition: "Good",
    listingType: "For Sale",
    images: ["https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80"],
    sellerName: "Ananya Patel",
    sellerEmail: "ananya@campus.edu",
    sellerPhone: "9988776655",
    location: "Girls Hostel 2",
    status: "Available",
    isActive: true,
  },
];

async function seed() {
  console.log("Connecting to MongoDB:", MONGODB_URI);
  await mongoose.connect(MONGODB_URI);

  console.log("Clearing existing sample data...");
  await Product.deleteMany({});
  await Favorite.deleteMany({});
  await Enquiry.deleteMany({});

  console.log(`Inserting ${seedProducts.length} campus products...`);
  const createdProducts = await Product.insertMany(seedProducts);
  console.log("Inserted products successfully!");

  // Insert sample enquiries
  const sampleEnquiries = [
    {
      productId: createdProducts[0]._id, // Casio calculator
      buyerName: "Rahul Sharma",
      buyerEmail: "rahul@campus.edu",
      message: "Hey Zeel, is the calculator still available? Can you do ₹850 if I collect it today from Hostel A?",
      offerPrice: 850,
      status: "Pending",
    },
    {
      productId: createdProducts[1]._id, // BS Grewal book
      buyerName: "Zeel Kundariya",
      buyerEmail: "zeel@campus.edu",
      message: "Hi Rahul, are all calculus pages intact? Can we meet near the library after 4 PM?",
      offerPrice: 400,
      status: "Accepted",
    },
  ];

  await Enquiry.insertMany(sampleEnquiries);
  console.log("Sample enquiries created.");

  // Insert sample favorite
  await Favorite.create({
    userEmail: "zeel@campus.edu",
    productId: createdProducts[1]._id,
  });
  console.log("Sample favorite created.");

  console.log("Database seeded successfully!");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seeding error:", err);
  process.exit(1);
});
