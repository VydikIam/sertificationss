import { NextResponse } from 'next/server';
import { db, Application } from '@/lib/db';

export async function POST(request: Request) {
    const body = await request.json();
    const newApp: Application = {
        ...body,
        id: Math.random().toString(36).substr(2, 9),
        status: 'new',
        date: new Date().toISOString(),
    };
    await db.applications.create(newApp);
    return NextResponse.json(newApp);
}

export async function GET() {
    // In a real app, you'd check auth here
    const apps = await db.applications.getAll();
    return NextResponse.json(apps);
}
