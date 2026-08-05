import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import LogoutButton from '@/components/LogoutButton';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get('bwg_admin_auth')?.value === 'true';

  if (!isAuthenticated) {
    redirect('/login');
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      {/* Sidebar */}
      <aside style={{
        width: '280px',
        backgroundColor: 'var(--color-bg-secondary)',
        borderRight: '1px solid var(--color-border)',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{ marginBottom: '3rem' }}>
          <img 
            src="/logo.png" 
            alt="Bolton White Group" 
            style={{ width: '100%', maxWidth: '240px', height: 'auto', maxHeight: '100px', objectFit: 'contain', objectPosition: 'left center' }} 
          />
          <p style={{ fontSize: '0.75rem', color: 'var(--color-fg-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '1rem' }}>
            Guest Feedback Portal
          </p>
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link href="/admin" style={{ display: 'block', padding: '0.75rem 1rem', textDecoration: 'none', color: 'var(--color-fg)', fontWeight: 500 }}>
            Dashboard
          </Link>
          <Link href="/admin/analytics" style={{ display: 'block', padding: '0.75rem 1rem', textDecoration: 'none', color: 'var(--color-fg)', fontWeight: 500 }}>
            Analytics
          </Link>
        </nav>

        <div style={{ 
          borderTop: '1px solid var(--color-border)', 
          paddingTop: '1.5rem',
          marginTop: 'auto'
        }}>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-fg-secondary)', marginBottom: '1rem' }}>
            Logged in as:<br/>
            <strong style={{ color: 'var(--color-fg)' }}>Admin</strong>
          </p>
          <LogoutButton />
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '3rem', overflowY: 'auto' }}>
        {children}
      </main>
    </div>
  );
}
