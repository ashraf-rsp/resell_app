import { NextRequest, NextResponse } from 'next/server';
import admin from '@/lib/firebase-admin';

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized: No token provided' }, { status: 401 });
    }

    const idToken = authHeader.split('Bearer ')[1];

    let decodedToken;
    try {
      decodedToken = await admin.auth().verifyIdToken(idToken);
    } catch (error) {
      return NextResponse.json({ error: 'Unauthorized: Invalid token' }, { status: 401 });
    }

    if (!decodedToken.role || decodedToken.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden: Only administrators can set roles' }, { status: 403 });
    }

    const { uid, role } = await req.json();

    await admin.auth().setCustomUserClaims(uid, { role });

    return NextResponse.json({ message: `Successfully set role "${role}" for user ${uid}` });
  } catch (error) {
    console.error('Error setting custom claims:', error);
    return NextResponse.json({ error: 'Failed to set custom claims' }, { status: 500 });
  }
}
