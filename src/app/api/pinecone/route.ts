import { getPinecone } from '@/lib/pinecone';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const pc = getPinecone();
        const indexName = 'emails';
        await pc.createIndexForModel({
            name: indexName,
            cloud: 'aws',
            region: 'us-east-1',
            embed: {
                model: 'llama-text-embed-v2',
                fieldMap: { text: 'subject' },
            },
            waitUntilReady: true,
        });
        return NextResponse.json({ message: 'db set up successful' }, { status: 200 })
    } catch (err) {
        return NextResponse.json({ message: 'db set up unsuccessful' }, { status: 500 })
    }
}