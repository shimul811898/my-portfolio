import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/portfolio";

const options = {
  serverSelectionTimeoutMS: 5000, // 5s timeout instead of hanging 30s
};

let client;

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClient) {
    global._mongoClient = new MongoClient(uri, options);
  }
  client = global._mongoClient;
} else {
  client = new MongoClient(uri, options);
}

export const isMongoConfigured = Boolean(
  process.env.MONGODB_URI &&
  !process.env.MONGODB_URI.includes("<username>") &&
  !process.env.MONGODB_URI.includes("<password>")
);

export const db = client.db();
export default client;
