import mongoose from "mongoose";

mongoose.set("bufferCommands", false);

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

const globalForMongoose = globalThis as typeof globalThis & {
  __mongooseCache?: MongooseCache;
};

const cached: MongooseCache = globalForMongoose.__mongooseCache ?? {
  conn: null,
  promise: null,
};

globalForMongoose.__mongooseCache = cached;

export async function connectDB(): Promise<boolean> {
  try {
    if (cached.conn && mongoose.connection.readyState === 1) {
      return true;
    }

    const uri = process.env.MONGODB_URI;

    if (!uri) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(
          "[DB] MongoDB not connected (MONGODB_URI not set) — using offline fallback"
        );
      }
      return false;
    }

    if (!cached.promise) {
      cached.promise = mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000,
        maxPoolSize: 10,
      });
    }

    cached.conn = await cached.promise;
    return true;
  } catch (error) {
    cached.promise = null;
    cached.conn = null;
    console.warn(
      "[DB] MongoDB connection failed — using offline fallback:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}