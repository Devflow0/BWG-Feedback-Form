import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import db from '@/lib/db';
import { Parser } from 'json2csv';
import * as xlsx from 'xlsx';

export async function GET(request: Request) {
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
    const format = searchParams.get('format') || 'csv';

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

    sql += ` ORDER BY created_at DESC`;

    const feedbackResult = await db.execute({ sql, args });
    const feedback = feedbackResult.rows as any[];

    if (format === 'csv') {
      const json2csvParser = new Parser({
        fields: ['id', 'property', 'rating', 'staff_rating', 'room_rating', 'food_rating', 'value_rating', 'guest_name', 'guest_email', 'comments', 'status', 'created_at']
      });
      const csv = json2csvParser.parse(feedback);

      return new NextResponse(csv, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': 'attachment; filename=feedback_export.csv'
        }
      });
    } else if (format === 'excel') {
      const worksheet = xlsx.utils.json_to_sheet(feedback);
      const workbook = xlsx.utils.book_new();
      xlsx.utils.book_append_sheet(workbook, worksheet, "Feedback");
      
      const buffer = xlsx.write(workbook, { type: 'buffer', bookType: 'xlsx' });

      return new NextResponse(buffer, {
        headers: {
          'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'Content-Disposition': 'attachment; filename=feedback_export.xlsx'
        }
      });
    }

    return NextResponse.json({ error: 'Unsupported format' }, { status: 400 });

  } catch (error) {
    console.error('Failed to export feedback:', error);
    return NextResponse.json(
      { error: 'Failed to export feedback' },
      { status: 500 }
    );
  }
}
