import FeedbackForm from '@/components/FeedbackForm';
import ImageSlideshow from '@/components/ImageSlideshow';

export default function Home() {
  return (
    <main className="split-screen">
      <div className="split-left" style={{
        backgroundColor: 'var(--color-bg-secondary)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '4rem',
        borderRight: '1px solid var(--color-border)'
      }}>
          <ImageSlideshow />
          <div style={{ maxWidth: '500px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
            <div style={{ marginBottom: '2rem' }}>
              <img 
                src="/logo.png" 
                alt="Bolton White Group" 
                style={{ width: '100%', maxWidth: '300px', height: 'auto', maxHeight: '140px', objectFit: 'contain', objectPosition: 'left center' }} 
              />
            </div>
            <h1 style={{ 
              fontSize: '4rem', 
              lineHeight: 1.1,
              marginBottom: '1.5rem',
              color: '#FFFFFF'
            }}>
              We value your experience.
            </h1>
            <p style={{ 
              fontSize: '1.125rem', 
              color: 'rgba(255, 255, 255, 0.8)', 
              maxWidth: '400px'
            }}>
              Your feedback is instrumental in our pursuit of excellence. Please share your thoughts with us.
            </p>
          </div>
        </div>

        <div className="split-right" style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        padding: '4rem',
        overflowY: 'auto',
        backgroundColor: 'var(--color-bg)'
      }}>
          <div style={{ maxWidth: '600px', width: '100%', margin: '0 auto' }}>
            <FeedbackForm />
          </div>
        </div>
    </main>
  );
}
