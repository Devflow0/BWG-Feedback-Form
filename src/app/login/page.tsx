'use client';

import { useState, useActionState } from 'react';
import { login } from './actions';

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(login, null);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-cream-dark)' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ color: 'var(--color-gold)', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '1rem', margin: 0 }}>
            Bolton White Group
          </h2>
          <div style={{ height: '1px', width: '30px', backgroundColor: 'var(--color-gold)', margin: '0.5rem auto 1rem' }}></div>
          <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Staff Portal</h1>
        </div>

        {state?.error && (
          <div style={{ backgroundColor: '#FEE2E2', color: '#B91C1C', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontSize: '0.875rem', textAlign: 'center' }}>
            {state.error}
          </div>
        )}

          <form action={formAction}>
          <div className="form-group">
            <label className="form-label" htmlFor="email">Username / Email</label>
            <input
              id="email"
              name="email"
              type="text"
              className="form-control"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-control"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '1rem' }}
            disabled={isPending}
          >
            {isPending ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
