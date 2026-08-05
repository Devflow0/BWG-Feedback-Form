'use client';

import { useState } from 'react';
import StarRating from './StarRating';

export default function FeedbackForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    property: '',
    rating: 0,
    staff_rating: 0,
    room_rating: 0,
    food_rating: 0,
    value_rating: 0,
    has_issue: 0,
    issue_details: '',
    comments: '',
    guest_name: '',
    guest_email: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.property || formData.rating === 0) {
      setError('Please select a property and provide a rating.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit feedback');
      }

      setIsSuccess(true);
    } catch (err) {
      setError('An error occurred while submitting. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="animate-fade-in" style={{ padding: '2rem 0' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Thank You</h2>
        <p style={{ color: 'var(--color-fg-secondary)', marginBottom: '2rem', fontSize: '1.125rem' }}>
          Your feedback has been received and will help us refine our services.
        </p>
        <p style={{ letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '0.875rem' }}>
          — Bolton White Group
        </p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {error && (
        <div style={{ backgroundColor: 'var(--color-error-bg)', color: 'var(--color-error)', padding: '1rem', border: '1px solid var(--color-error)', marginBottom: '2rem' }}>
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="property">Property Visited</label>
          <select
            id="property"
            className="form-control"
            value={formData.property}
            onChange={(e) => setFormData({ ...formData, property: e.target.value })}
            required
            style={{ appearance: 'none', borderRadius: 0 }}
          >
            <option value="" disabled>Select a property</option>
            <option value="Johnwood Hotel">Johnwood Hotel</option>
            <option value="Bolton White Hotel">Bolton White Hotel</option>
            <option value="Bolton White Residence">Bolton White Residence</option>
            <option value="Bolton White Event Center">Bolton White Event Center</option>
          </select>
        </div>

        <div className="form-group" style={{ margin: '3rem 0 1rem 0' }}>
          <label className="form-label">Overall Experience</label>
          <div style={{ marginTop: '0.5rem' }}>
            <StarRating
              value={formData.rating}
              onChange={(rating) => setFormData({ ...formData, rating })}
            />
          </div>
        </div>

        <div className="grid-2-col" style={{ marginBottom: '3rem' }}>
          <div>
            <label className="form-label" style={{ fontSize: '0.75rem', marginBottom: '0.25rem' }}>Staff & Service</label>
            <StarRating value={formData.staff_rating} onChange={(staff_rating) => setFormData({ ...formData, staff_rating })} />
          </div>
          <div>
            <label className="form-label" style={{ fontSize: '0.75rem', marginBottom: '0.25rem' }}>Room Comfort</label>
            <StarRating value={formData.room_rating} onChange={(room_rating) => setFormData({ ...formData, room_rating })} />
          </div>
          <div>
            <label className="form-label" style={{ fontSize: '0.75rem', marginBottom: '0.25rem' }}>Food & Beverage</label>
            <StarRating value={formData.food_rating} onChange={(food_rating) => setFormData({ ...formData, food_rating })} />
          </div>
          <div>
            <label className="form-label" style={{ fontSize: '0.75rem', marginBottom: '0.25rem' }}>Value for Money</label>
            <StarRating value={formData.value_rating} onChange={(value_rating) => setFormData({ ...formData, value_rating })} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={formData.has_issue === 1}
              onChange={(e) => setFormData({ ...formData, has_issue: e.target.checked ? 1 : 0 })}
              style={{ width: '1.25rem', height: '1.25rem', accentColor: 'var(--color-fg)' }}
            />
            I would like to report an issue
          </label>
          
          {formData.has_issue === 1 && (
            <div style={{ marginTop: '1rem', animation: 'fadeIn 0.3s ease-out' }}>
              <textarea
                className="form-control"
                rows={2}
                placeholder="Please describe the issue in detail..."
                value={formData.issue_details}
                onChange={(e) => {
                  setFormData({ ...formData, issue_details: e.target.value });
                  e.target.style.height = 'inherit';
                  e.target.style.height = `${e.target.scrollHeight}px`;
                }}
                style={{ resize: 'none', overflow: 'hidden' }}
                required
              />
            </div>
          )}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="comments">Comments & Suggestions</label>
          <textarea
            id="comments"
            className="form-control"
            rows={1}
            placeholder="Tell us about your experience..."
            value={formData.comments}
            onChange={(e) => {
              setFormData({ ...formData, comments: e.target.value });
              // Auto-resize
              e.target.style.height = 'inherit';
              e.target.style.height = `${e.target.scrollHeight}px`;
            }}
            style={{ resize: 'none', overflow: 'hidden' }}
          />
        </div>

        <div className="grid-2-col">
          <div className="form-group">
            <label className="form-label" htmlFor="name">Name (Optional)</label>
            <input
              id="name"
              type="text"
              className="form-control"
              placeholder="John Doe"
              value={formData.guest_name}
              onChange={(e) => setFormData({ ...formData, guest_name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email (Optional)</label>
            <input
              id="email"
              type="email"
              className="form-control"
              placeholder="john@example.com"
              value={formData.guest_email}
              onChange={(e) => setFormData({ ...formData, guest_email: e.target.value })}
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '2rem', padding: '1.25rem' }}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  );
}
