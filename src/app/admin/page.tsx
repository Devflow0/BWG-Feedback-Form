import db from '@/lib/db';
import { MessageSquare, Star, Calendar, TrendingUp } from 'lucide-react';

export default async function AdminDashboard() {
  // Fetch summary stats
  const totalFeedbackResult = await db.execute('SELECT COUNT(*) as count FROM feedback');
  const avgRatingResult = await db.execute('SELECT AVG(rating) as avg FROM feedback');
  
  // Feedback this month
  const thisMonthResult = await db.execute(`
    SELECT COUNT(*) as count FROM feedback 
    WHERE strftime('%Y-%m', created_at) = strftime('%Y-%m', 'now')
  `);

  // Feedback this week (SQLite doesn't have a direct 'week' function that's easy, so we use days)
  const thisWeekResult = await db.execute(`
    SELECT COUNT(*) as count FROM feedback 
    WHERE created_at >= date('now', '-7 days')
  `);

  const totalCount = Number(totalFeedbackResult.rows[0].count) || 0;
  const avgRating = Number(avgRatingResult.rows[0].avg) || 0;
  const thisMonthCount = Number(thisMonthResult.rows[0].count) || 0;
  const thisWeekCount = Number(thisWeekResult.rows[0].count) || 0;

  const stats = [
    { label: 'Total Feedback', value: totalCount, icon: <MessageSquare size={24} color="var(--color-fg)" />, color: 'var(--color-bg-secondary)' },
    { label: 'Average Rating', value: avgRating.toFixed(1), icon: <Star size={24} color="var(--color-fg)" />, color: 'var(--color-bg-secondary)' },
    { label: 'Feedback This Month', value: thisMonthCount, icon: <Calendar size={24} color="#059669" />, color: '#D1FAE5' },
    { label: 'Feedback This Week', value: thisWeekCount, icon: <TrendingUp size={24} color="#2563EB" />, color: '#DBEAFE' },
  ];

  const recentFeedbackResult = await db.execute(`
    SELECT * FROM feedback ORDER BY created_at DESC LIMIT 5
  `);
  const recentFeedback = recentFeedbackResult.rows as any[];

  return (
    <div>
      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', marginBottom: '2rem' }}>
        {stats.map((stat, i) => (
          <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem' }}>
            <div style={{ 
              width: '56px', height: '56px', borderRadius: '50%', backgroundColor: stat.color, 
              display: 'flex', alignItems: 'center', justifyContent: 'center' 
            }}>
              {stat.icon}
            </div>
            <div>
              <div style={{ fontSize: '0.875rem', color: 'var(--color-fg-secondary)', fontWeight: 500, marginBottom: '0.25rem' }}>{stat.label}</div>
              <div style={{ fontSize: '1.875rem', fontWeight: 600, color: 'var(--color-fg)', lineHeight: 1 }}>{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Recent Feedback</h2>
      <div className="card" style={{ padding: '0' }}>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Rating</th>
                <th>Guest</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentFeedback.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center" style={{ padding: '2rem' }}>No feedback received yet.</td>
                </tr>
              ) : (
                recentFeedback.map((item) => (
                  <tr key={item.id as number}>
                    <td style={{ fontWeight: 500 }}>{item.property}</td>
                    <td>
                      <div className="flex items-center gap-1">
                        {item.rating as number} <Star size={14} fill="var(--color-fg)" color="var(--color-fg)" />
                      </div>
                    </td>
                    <td>{item.guest_name || 'Anonymous'}</td>
                    <td>{new Date(item.created_at as string).toLocaleDateString()}</td>
                    <td>
                      <span className={`badge badge-${(item.status as string).toLowerCase()}`}>{item.status}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
