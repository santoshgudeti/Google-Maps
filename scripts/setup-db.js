/**
 * Database Setup Script (JavaScript version)
 * Creates MongoDB collections and indexes for the Address module
 */

require('dotenv').config(); // Load environment variables from .env file
const mongoose = require("mongoose");

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("Please define MONGODB_URI in your .env.local file");
  process.exit(1);
}

async function setupDatabase() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("Connected successfully!");

    // Get the database
    const db = mongoose.connection.db;
    if (!db) throw new Error("Database connection failed");

    // Create collections with schema validation
    console.log("Creating Address collection...");

    try {
      await db.createCollection("addresses", {
        validator: {
          $jsonSchema: {
            bsonType: "object",
            required: [
              "userId",
              "label",
              "fullAddress",
              "houseNumber",
              "cityId",
              "cityName",
              "pincode",
              "latitude",
              "longitude",
            ],
            properties: {
              _id: { bsonType: "objectId" },
              userId: { bsonType: "string" },
              label: {
                enum: ["HOME", "WORK", "OTHER", "CUSTOM"],
              },
              fullAddress: { bsonType: "string" },
              houseNumber: { bsonType: "string" },
              landmark: { bsonType: "string" },
              cityId: { bsonType: "string" },
              cityName: { bsonType: "string" },
              pincode: { bsonType: "string" },
              latitude: { bsonType: "double" },
              longitude: { bsonType: "double" },
              isDefault: { bsonType: "bool" },
              isDeleted: { bsonType: "bool" },
              createdAt: { bsonType: "date" },
              updatedAt: { bsonType: "date" },
            },
          },
        },
      });
      console.log("✓ Addresses collection created");
    } catch (error) {
      if (error.codeName === "NamespaceExists") {
        console.log("✓ Addresses collection already exists");
      } else {
        throw error;
      }
    }

    // Create indexes
    console.log("Creating indexes...");
    const collection = db.collection("addresses");

    await collection.createIndex({ userId: 1 });
    console.log("✓ userId index created");

    await collection.createIndex({ userId: 1, isDeleted: 1 });
    console.log("✓ userId + isDeleted index created");

    await collection.createIndex({ userId: 1, isDefault: 1 });
    console.log("✓ userId + isDefault index created");

    console.log("\n✓ Database setup completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Database setup failed:", error);
    process.exit(1);
  }
}

setupDatabase();


