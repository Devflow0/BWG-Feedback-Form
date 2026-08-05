import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import db, { dbReady } from '@/lib/db';

export async function POST(request: Request) {
  try {
    await dbReady; // Ensure tables are initialized on cold start

    const body = await request.json();
    const { 
      property, rating, staff_rating, room_rating, food_rating, value_rating, 
      has_issue, issue_details, comments, guest_name, guest_email 
    } = body;

    // Basic validation
    if (!property || !rating) {
      return NextResponse.json(
        { error: 'Property and rating are required' },
        { status: 400 }
      );
    }

    // Capture IP from headers
    const forwardedFor = request.headers.get('x-forwarded-for');
    const ip_address = forwardedFor ? forwardedFor.split(',')[0] : '127.0.0.1';

    const result = await db.execute({
      sql: `
        INSERT INTO feedback (
          property, rating, staff_rating, room_rating, food_rating, value_rating, 
          has_issue, issue_details, comments, guest_name, guest_email, ip_address
        )
        VALUES (
          ?, ?, ?, ?, ?, ?, 
          ?, ?, ?, ?, ?, ?
        )
      `,
      args: [
        property,
        rating,
        staff_rating || null,
        room_rating || null,
        food_rating || null,
        value_rating || null,
        has_issue || 0,
        issue_details || null,
        comments || null,
        guest_name || null,
        guest_email || null,
        ip_address
      ]
    });

    // In libsql, lastInsertRowid is BigInt, so we convert it to Number for JSON serialization
    return NextResponse.json({ success: true, id: Number(result.lastInsertRowid) });
  } catch (error) {
    console.error('Failed to submit feedback:', error);
    return NextResponse.json(
      { error: 'Failed to submit feedback' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    await dbReady; // Ensure tables are initialized on cold start

    const cookieStore = await cookies();
    const isAuthenticated = cookieStore.get('bwg_admin_auth')?.value === 'true';

    if (!isAuthenticated) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const property = searchParams.get('property') || '';
    const rating = searchParams.get('rating') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = 10;
    const offset = (page - 1) * limit;

    let sql = 'SELECT * FROM feedback WHERE 1=1';
    const args: any[] = [];

    if (search) {
      sql += ` AND (guest_name LIKE ? OR guest_email LIKE ? OR comments LIKE ?)`;
      args.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (property) {
      sql += ` AND property = ?`;
      args.push(property);
    }

    if (rating) {
      sql += ` AND rating = ?`;
      args.push(rating);
    }

    // Count total
    const countSql = sql.replace('SELECT *', 'SELECT COUNT(*) as total');
    const totalResult = await db.execute({ sql: countSql, args });
    const total = Number(totalResult.rows[0].total) || 0;

    // Add sorting and pagination
    sql += ` ORDER BY created_at DESC LIMIT ? OFFSET ?`;
    args.push(limit, offset);

    const feedbackResult = await db.execute({ sql, args });
    const feedback = feedbackResult.rows;

    return NextResponse.json({
      feedback,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error('Failed to fetch feedback:', error);
    return NextResponse.json(
      { error: 'Failed to fetch feedback' },
      { status: 500 }
    );
  }
}
