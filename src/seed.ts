import mongoose from "mongoose";
import dotenv from "dotenv";
import Service from "./models/Service";

dotenv.config();

const seeds = [
  {
    name: "Cuci AC Split",
    description: "Jasa cuci AC split segala merk, garansi dingin.",
    price: 75000,
    image_url: "https://placehold.co/600x400?text=AC+Service",
  },
  {
    name: "Cleaning Service",
    description: "Pembersihan rumah harian, sapu pel dan lap kaca.",
    price: 50000,
    image_url: "https://placehold.co/600x400?text=Cleaning",
  },
  {
    name: "Pijat Refleksi",
    description: "Pijat seluruh badan untuk menghilangkan pegal.",
    price: 100000,
    image_url: "https://placehold.co/600x400?text=Massage",
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log("Connected to MongoDB");

    // Clear existing data
    await Service.deleteMany({});
    console.log("Old services removed");

    // Insert new data
    await Service.insertMany(seeds);
    console.log("Reference data inserted successfully!");

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
