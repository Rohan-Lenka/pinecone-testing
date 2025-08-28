import { records } from '@/assests/sampleData';
import { getPinecone } from '@/lib/pinecone';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const pc = getPinecone();
        const index = pc.index('testing').namespace("historical-figures");
        await index.upsertRecords(records);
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
        const index = pc.index('testing').namespace('historical-figures')
        const results = await index.searchRecords({
            query: {
                topK: 10,
                inputs: { text: query },
            },
        });
        return NextResponse.json({ message: 'query successful! ', array: results.result.hits }, { status: 200 })
    } catch (err) {
        return NextResponse.json({ message: 'error while query' }, { status: 500 })
    }
}