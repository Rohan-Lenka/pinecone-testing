import emails from '@/assests/sampleEmails';
import { getPinecone } from '@/lib/pinecone';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const pc = getPinecone();
        const index = pc.index('emails').namespace("me@gmail.com");
        await index.upsertRecords(emails);
        return NextResponse.json({ message: 'data set-up done' }, { status: 200 })
    } catch (err) {
        return NextResponse.json({ message: 'data set up error' }, { status: 500 })
    }
}

export async function POST(req: Request) {
    try {
        const pc = getPinecone();
        const body: { query: string } = await req.json()
        const { query } = body
        const index = pc.index('emails').namespace('me@gmail.com')
        const results = await index.searchRecords({
            query: {
                topK: 10,
                inputs: { text: query },
            },
            // for more accurate results, add 
            rerank: {
                model: 'bge-reranker-v2-m3',
                topN: 5,
                rankFields: ['content'],
            },
            // this much 
        });
        return NextResponse.json({ message: 'query successful! ', array: results.result.hits }, { status: 200 })
    } catch (err) {
        return NextResponse.json({ message: 'error while query' }, { status: 500 })
    }
}