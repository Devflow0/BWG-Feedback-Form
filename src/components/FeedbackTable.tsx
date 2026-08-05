'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, Download, Star, Eye, Trash2 } from 'lucide-react';
import { useSession } from 'next-auth/react';

export default function FeedbackTable() {
  const { data: session } = useSession();
  const isExecutive = (session?.user as any)?.role === 'executives';

  const [feedback, setFeedback] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Filters
  const [search, setSearch] = useState('');
  const [propertyFilter, setPropertyFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');

  // Modal
  const [selectedFeedback, setSelectedFeedback] = useState<any | null>(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const fetchFeedback = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams({
        page: page.toString(),
        search,
        property: propertyFilter,
        rating: ratingFilter,
      });
      const res = await fetch(`/api/feedback?${query.toString()}`);
      const data = await res.json();
      if (data.feedback) {
        setFeedback(data.feedback);
        setTotal(data.total);
        setTotalPages(data.totalPages);
      }
    } catch (err) {
      console.error('Failed to fetch feedback', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, [page, search, propertyFilter, ratingFilter]);

  const handleStatusChange = async (id: number, newStatus: string) => {
    setIsUpdatingStatus(true);
    try {
      const res = await fetch(`/api/feedback/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setFeedback(feedback.map(f => f.id === id ? { ...f, status: newStatus } : f));
        if (selectedFeedback && selectedFeedback.id === id) {
          setSelectedFeedback({ ...selectedFeedback, status: newStatus });
        }
      }
    } catch (err) {
      console.error('Failed to update status', err);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this feedback?')) return;
    try {
      const res = await fetch(`/api/feedback/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchFeedback();
        setSelectedFeedback(null);
      }
    } catch (err) {
      console.error('Failed to delete feedback', err);
    }
  };

  const handleExport = () => {
    const query = new URLSearchParams({ search, property: propertyFilter, rating: ratingFilter });
    window.location.href = `/api/export?${query.toString()}`;
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flex: 1, minWidth: '300px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-fg-secondary)' }} />
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search names, emails, comments..." 
              style={{ paddingLeft: '2.5rem' }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select className="form-control" style={{ width: 'auto' }} value={propertyFilter} onChange={(e) => setPropertyFilter(e.target.value)}>
            <option value="">All Properties</option>
            <option value="Bolton White Hotel">Bolton White Hotel</option>
            <option value="Greyhills by Bolton">Greyhills by Bolton</option>
            <option value="Johnwood Hotel">Johnwood Hotel</option>
          </select>
          <select className="form-control" style={{ width: 'auto' }} value={ratingFilter} onChange={(e) => setRatingFilter(e.target.value)}>
            <option value="">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>
        <button className="btn btn-outline" onClick={handleExport} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <Download size={18} /> Export CSV
        </button>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Property</th>
                <th>Guest</th>
                <th>Overall</th>
                <th>Staff</th>
                <th>Room</th>
                <th>Food</th>
                <th>Value</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={11} className="text-center" style={{ padding: '2rem' }}>Loading...</td></tr>
              ) : feedback.length === 0 ? (
                <tr><td colSpan={11} className="text-center" style={{ padding: '2rem' }}>No feedback found.</td></tr>
              ) : (
                feedback.map((item) => (
                  <tr 
                    key={item.id} 
                    onClick={() => setSelectedFeedback(item)}
                    style={{ cursor: 'pointer', transition: 'background-color 0.2s' }}
                  >
                    <td style={{ color: 'var(--color-fg-secondary)', fontSize: '0.875rem' }}>#{item.id}</td>
                    <td>
                      <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                        {new Date(item.created_at).toLocaleDateString()}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-fg-secondary)' }}>
                        {new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </td>
                    <td style={{ fontWeight: 500 }}>{item.property}</td>
                    <td>
                      <div>{item.guest_name || 'Anonymous'}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-fg-secondary)' }}>{item.guest_email}</div>
                    </td>
                    <td>
                      <div className="flex items-center gap-1" style={{ fontWeight: 600, color: 'var(--color-gold)' }}>
                        {item.rating} <Star size={14} fill="var(--color-gold)" color="var(--color-gold)" />
                      </div>
                    </td>
                    <td style={{ textAlign: 'center' }}>{item.staff_rating ? `${item.staff_rating} ★` : '-'}</td>
                    <td style={{ textAlign: 'center' }}>{item.room_rating ? `${item.room_rating} ★` : '-'}</td>
                    <td style={{ textAlign: 'center' }}>{item.food_rating ? `${item.food_rating} ★` : '-'}</td>
                    <td style={{ textAlign: 'center' }}>{item.value_rating ? `${item.value_rating} ★` : '-'}</td>
                    <td>
                      <span className={`badge badge-${item.status.toLowerCase()}`}>{item.status}</span>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn btn-outline" style={{ padding: '0.25rem 0.5rem' }} onClick={(e) => { e.stopPropagation(); setSelectedFeedback(item); }}>
                          <Eye size={16} />
                        </button>
                        {isExecutive && (
                          <button className="btn" style={{ padding: '0.25rem 0.5rem', color: '#DC2626', border: '1px solid #DC2626', backgroundColor: 'transparent' }} onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}>
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ padding: '1rem', borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--color-fg-secondary)' }}>Showing {feedback.length} of {total} entries</span>
            <div className="flex gap-2">
              <button className="btn btn-outline" style={{ padding: '0.5rem 1rem' }} disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</button>
              <button className="btn btn-outline" style={{ padding: '0.5rem 1rem' }} disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next</button>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedFeedback && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}>
            <button 
              onClick={() => setSelectedFeedback(null)}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--color-fg-secondary)' }}
            >
              &times;
            </button>
            
            <h2 style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)' }}>
              Feedback Details <span style={{ color: 'var(--color-fg-secondary)', fontSize: '1rem' }}>#{selectedFeedback.id}</span>
            </h2>

            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-fg-secondary)', marginBottom: '0.25rem' }}>Property</div>
                <div style={{ fontWeight: 500 }}>{selectedFeedback.property}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-fg-secondary)', marginBottom: '0.25rem' }}>Date Submitted</div>
                <div style={{ fontWeight: 500 }}>{new Date(selectedFeedback.created_at).toLocaleString()}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-fg-secondary)', marginBottom: '0.25rem' }}>Guest Name</div>
                <div style={{ fontWeight: 500 }}>{selectedFeedback.guest_name || 'Anonymous'}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-fg-secondary)', marginBottom: '0.25rem' }}>Guest Email</div>
                <div style={{ fontWeight: 500 }}>{selectedFeedback.guest_email || 'N/A'}</div>
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.875rem', color: 'var(--color-fg-secondary)', marginBottom: '0.5rem' }}>Overall Rating</div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={24} fill={selectedFeedback.rating >= star ? "var(--color-fg)" : "transparent"} color={selectedFeedback.rating >= star ? "var(--color-fg)" : "var(--color-border)"} />
                ))}
              </div>
            </div>

            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-fg-secondary)', marginBottom: '0.25rem' }}>Staff & Service</div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} fill={(selectedFeedback.staff_rating || 0) >= star ? "var(--color-fg)" : "transparent"} color={(selectedFeedback.staff_rating || 0) >= star ? "var(--color-fg)" : "var(--color-border)"} />
                  ))}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-fg-secondary)', marginBottom: '0.25rem' }}>Room Comfort</div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} fill={(selectedFeedback.room_rating || 0) >= star ? "var(--color-fg)" : "transparent"} color={(selectedFeedback.room_rating || 0) >= star ? "var(--color-fg)" : "var(--color-border)"} />
                  ))}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-fg-secondary)', marginBottom: '0.25rem' }}>Food & Beverage</div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} fill={(selectedFeedback.food_rating || 0) >= star ? "var(--color-fg)" : "transparent"} color={(selectedFeedback.food_rating || 0) >= star ? "var(--color-fg)" : "var(--color-border)"} />
                  ))}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-fg-secondary)', marginBottom: '0.25rem' }}>Value for Money</div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} fill={(selectedFeedback.value_rating || 0) >= star ? "var(--color-fg)" : "transparent"} color={(selectedFeedback.value_rating || 0) >= star ? "var(--color-fg)" : "var(--color-border)"} />
                  ))}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem', backgroundColor: 'var(--color-bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.875rem', color: 'var(--color-fg-secondary)', marginBottom: '0.5rem' }}>Comments</div>
              <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{selectedFeedback.comments || 'No comments provided.'}</p>
            </div>

            {selectedFeedback.has_issue === 1 && (
              <div style={{ marginBottom: '1.5rem', backgroundColor: 'var(--color-error-bg)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-error)' }}>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-error)', fontWeight: 500, marginBottom: '0.5rem' }}>Reported Issue</div>
                <p style={{ margin: 0, whiteSpace: 'pre-wrap', color: 'var(--color-fg)' }}>{selectedFeedback.issue_details}</p>
              </div>
            )}

            <div style={{ padding: '1.5rem', backgroundColor: 'var(--color-bg-secondary)', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-fg-secondary)', marginBottom: '0.25rem' }}>Status</div>
                <div style={{ fontWeight: 600 }}>{selectedFeedback.status}</div>
              </div>
              <div className="flex gap-2">
                {selectedFeedback.status !== 'New' && (
                  <button className="btn btn-outline" style={{ padding: '0.5rem 1rem' }} onClick={() => handleStatusChange(selectedFeedback.id, 'New')} disabled={isUpdatingStatus}>Mark New</button>
                )}
                {selectedFeedback.status !== 'Reviewed' && (
                  <button className="btn btn-outline" style={{ padding: '0.5rem 1rem' }} onClick={() => handleStatusChange(selectedFeedback.id, 'Reviewed')} disabled={isUpdatingStatus}>Mark Reviewed</button>
                )}
                {selectedFeedback.status !== 'Resolved' && (
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }} onClick={() => handleStatusChange(selectedFeedback.id, 'Resolved')} disabled={isUpdatingStatus}>Mark Resolved</button>
                )}
              </div>
            </div>
            
            {isExecutive && (
              <div style={{ marginTop: '1rem', textAlign: 'right' }}>
                 <button className="btn" style={{ color: '#DC2626', background: 'transparent', border: 'none', textDecoration: 'underline' }} onClick={() => handleDelete(selectedFeedback.id)}>
                   Delete Feedback
                 </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
