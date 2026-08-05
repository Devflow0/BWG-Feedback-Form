import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import db from '@/lib/db';

export async function POST(request: Request) {
  try {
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

    const stmt = db.prepare(`
      INSERT INTO feedback (
        property, rating, staff_rating, room_rating, food_rating, value_rating, 
        has_issue, issue_details, comments, guest_name, guest_email, ip_address
      )
      VALUES (
        @property, @rating, @staff_rating, @room_rating, @food_rating, @value_rating, 
        @has_issue, @issue_details, @comments, @guest_name, @guest_email, @ip_address
      )
    `);

    const result = stmt.run({
      property,
      rating,
      staff_rating: staff_rating || null,
      room_rating: room_rating || null,
      food_rating: food_rating || null,
      value_rating: value_rating || null,
      has_issue: has_issue || 0,
      issue_details: issue_details || null,
      comments: comments || null,
      guest_name: guest_name || null,
      guest_email: guest_email || null,
      ip_address,
    });

    return NextResponse.json({ success: true, id: result.lastInsertRowid });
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

    let query = 'SELECT * FROM feedback WHERE 1=1';
    const params: any = {};

    if (search) {
      query += ` AND (guest_name LIKE @search OR guest_email LIKE @search OR comments LIKE @search)`;
      params.search = `%${search}%`;
    }

    if (property) {
      query += ` AND property = @property`;
      params.property = property;
    }

    if (rating) {
      query += ` AND rating = @rating`;
      params.rating = rating;
    }

    // Count total
    const countQuery = query.replace('SELECT *', 'SELECT COUNT(*) as total');
    const totalResult = db.prepare(countQuery).get(params) as { total: number };

    // Add sorting and pagination
    query += ` ORDER BY created_at DESC LIMIT @limit OFFSET @offset`;
    params.limit = limit;
    params.offset = offset;

    const feedback = db.prepare(query).all(params);

    return NextResponse.json({
      feedback,
      total: totalResult.total,
      page,
      totalPages: Math.ceil(totalResult.total / limit),
    });
  } catch (error) {
    console.error('Failed to fetch feedback:', error);
    return NextResponse.json(
      { error: 'Failed to fetch feedback' },
      { status: 500 }
    );
  }
}
