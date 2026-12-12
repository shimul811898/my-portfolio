import { MongoClient } from "mongodb";
import fs from "fs";
import path from "path";
import { initialProjects, initialCertifications } from "../src/data/fallbackData.js";

// Read .env file manually
const envPath = path.resolve(process.cwd(), ".env");
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf-8");
  envContent.split("\n").forEach((line) => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith("#") && trimmed.includes("=")) {
      const [key, ...values] = trimmed.split("=");
      process.env[key.trim()] = values.join("=").trim();
    }
  });
}

const uri = process.env.MONGODB_URI;

if (!uri || uri.includes("<username>") || uri.includes("<password>")) {
  console.error("❌ ERROR: MONGODB_URI .env ফাইলে পাওয়া যায়নি অথবা এখনও ডামি (<username>:<password>) রয়েছে।");
  console.log("দয়া করে .env ফাইলে আপনার আসল MongoDB Atlas URI দিন।");
  process.exit(1);
}

async function seed() {
  const client = new MongoClient(uri);
  try {
    console.log("Connecting to MongoDB...");
    await client.connect();
    console.log("Connected successfully!");

    const db = client.db();

    // 1. Seed Projects
    const projectsCol = db.collection("projects");
    const existingProjectsCount = await projectsCol.countDocuments();
    if (existingProjectsCount === 0) {
      const toInsert = initialProjects.map((p, idx) => ({
        ...p,
        order: idx,
        isVisible: true,
        createdAt: new Date(),
      }));
      await projectsCol.insertMany(toInsert);
      console.log(`✅ ${toInsert.length} projects successfully seeded to MongoDB!`);
    } else {
      console.log(`ℹ️ Projects collection already has ${existingProjectsCount} items.`);
    }

    // 2. Seed Certifications
    const certsCol = db.collection("certifications");
    const existingCertsCount = await certsCol.countDocuments();
    if (existingCertsCount === 0) {
      const toInsertCerts = initialCertifications.map((c, idx) => ({
        ...c,
        order: idx,
        createdAt: new Date(),
      }));
      await certsCol.insertMany(toInsertCerts);
      console.log(`✅ ${toInsertCerts.length} certifications successfully seeded to MongoDB!`);
    } else {
      console.log(`ℹ️ Certifications collection already has ${existingCertsCount} items.`);
    }

    console.log("🎉 Database seeding completed successfully!");
  } catch (err) {
    console.error("❌ MongoDB Seeding failed:", err.message);
  } finally {
    await client.close();
  }
}

seed();
