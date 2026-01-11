import { NextResponse } from 'next/server';
import { db, BlogPost } from '@/lib/db';

export async function GET() {
    const posts = await db.posts.getAll();
    return NextResponse.json(posts);
}

export async function POST(request: Request) {
    const body = await request.json();
    const newPost: BlogPost = {
        ...body,
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toISOString().split('T')[0],
    };
    await db.posts.create(newPost);
    return NextResponse.json(newPost);
}

export async function PUT(request: Request) {
    const body = await request.json();
    // Assume body contains the full updated post
    await db.posts.update(body);
    return NextResponse.json(body);
}
