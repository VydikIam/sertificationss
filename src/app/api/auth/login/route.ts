import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export async function POST(request: Request) {
    const body = await request.json();
    const { username, password } = body;

    const usersPath = path.join(process.cwd(), 'data', 'users.json');
    const usersData = await fs.readFile(usersPath, 'utf-8');
    const users = JSON.parse(usersData);

    const user = users.find((u: any) => u.username === username && u.password === password);

    if (user) {
        // Return a dummy token or cookie
        const response = NextResponse.json({ success: true, user: { name: user.name, username: user.username } });
        response.cookies.set('auth_token', 'dummy-token', { httpOnly: true, path: '/' });
        return response;
    }

    return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
}
