import { MongoClient, MongoClientOptions } from 'mongodb';

const uri = process.env.MONGODB_URI as string;
const options: MongoClientOptions = {};


let client: MongoClient;
let clientPromise: Promise<MongoClient>;

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (process.env.NODE_ENV === 'development') {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri || "mongodb://dummy");
    global._mongoClientPromise = client.connect().catch(e => { console.error(e); return client; });  
  }
  clientPromise = global._mongoClientPromise;
} else {
  const getClientPromise = () => {
    if (!clientPromise) {
      client = new MongoClient(uri || "mongodb://dummy");
      clientPromise = client.connect().catch(e => { console.error(e); return client; });
    }
    return clientPromise;
  };
  clientPromise = getClientPromise();
}

export default clientPromise;