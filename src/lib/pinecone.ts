import { Pinecone } from '@pinecone-database/pinecone';

let pineconeInstance: Pinecone | null = null;

export const getPinecone = () => {
  if (!pineconeInstance) {
    pineconeInstance = new Pinecone({
      apiKey: process.env.NEXT_PUBLIC_PINECONE_API_KEY || 'default'
    });
  }
  return pineconeInstance;
};
