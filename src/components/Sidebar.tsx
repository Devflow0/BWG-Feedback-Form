'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, MessageSquare, BarChart3, LogOut } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = () => {
    document.cookie = 'bwg_admin_auth=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    router.push('/login');
  };

  const links = [
    { href: '/admin', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { href: '/admin/feedback', label: 'Feedback', icon: <MessageSquare size={20} /> },
    { href: '/admin/analytics', label: 'Analytics', icon: <BarChart3 size={20} /> },
  ];

  return (
    <div style={{
      width: '250px',
      backgroundColor: 'var(--color-white)',
      borderRight: '1px solid var(--color-gray-200)',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'sticky',
      top: 0
    }}>
      <div style={{ padding: '2rem 1.5rem', textAlign: 'center', borderBottom: '1px solid var(--color-gray-200)' }}>
        <h2 style={{ color: 'var(--color-gold)', letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.875rem', margin: 0 }}>
          Bolton White Group
        </h2>
      </div>

      <nav style={{ padding: '1.5rem 1rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {links.map((link) => {
          const isActive = pathname === link.href || (link.href !== '/admin' && pathname.startsWith(link.href));
          return (
            <Link
              key={link.href}
              href={link.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                color: isActive ? 'var(--color-gold)' : 'var(--color-gray-600)',
                backgroundColor: isActive ? 'rgba(184, 151, 104, 0.1)' : 'transparent',
                fontWeight: isActive ? 600 : 500,
                textDecoration: 'none',
                transition: 'all 0.2s ease'
              }}
            >
              {link.icon}
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div style={{ padding: '1.5rem 1rem', borderTop: '1px solid var(--color-gray-200)' }}>
        <button
          onClick={handleSignOut}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem 1rem',
            width: '100%',
            backgroundColor: 'transparent',
            border: 'none',
            color: 'var(--color-gray-600)',
            fontWeight: 500,
            cursor: 'pointer',
            textAlign: 'left'
          }}
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
