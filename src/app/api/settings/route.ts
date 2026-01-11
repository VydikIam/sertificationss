import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
    const settings = await db.settings.getAll();
    return NextResponse.json(settings);
}

export async function POST(request: Request) {
    const body = await request.json();
    await db.settings.update(body);
    return NextResponse.json({ success: true });
}
