import { logout } from '@/app/login/actions';

export default function LogoutButton() {
  return (
    <form action={logout}>
      <button
        type="submit"
        className="btn btn-outline"
        style={{ width: '100%', fontSize: '0.75rem', padding: '0.5rem 1rem' }}
      >
        Sign Out
      </button>
    </form>
  );
}
