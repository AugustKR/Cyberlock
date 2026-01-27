import { MongoClient, Db } from 'mongodb';

const MONGO_URI = process.env.MONGODB_URI as string;
const DB_NAME = process.env.MONGODB_DB as string;

if (!MONGO_URI) {
  throw new Error('❌ MONGODB_URI is not defined in environment variables');
}

let cachedDb: Db | null = null;
let cachedClient: MongoClient | null = null;

export async function connectDB(): Promise<Db> {
  if (cachedDb) return cachedDb;

  try {
    if (!cachedClient) {
      cachedClient = new MongoClient(MONGO_URI);
      await cachedClient.connect();
      console.log('✅ Connected to MongoDB');
    }

    cachedDb = cachedClient.db(DB_NAME);
    return cachedDb;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    throw error;
  }
}

export async function getQuestionsCollection() {
  const db = await connectDB();
  return db.collection('slides');
}
