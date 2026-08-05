import FeedbackTable from '@/components/FeedbackTable';

export default function FeedbackPage() {
  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Feedback Management</h2>
        <p style={{ color: 'var(--color-gray-500)' }}>View, search, and manage all guest feedback.</p>
      </div>
      <FeedbackTable />
    </div>
  );
}
