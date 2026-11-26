import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LockKeyhole, ShieldCheck } from 'lucide-react';
import { salonInfo } from '../data/siteData';
import { useSalon } from '../context/SalonContext';

export default function OwnerLoginPage() {
  const { isOwnerLoggedIn, loginOwner } = useSalon();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOwnerLoggedIn) {
      navigate('/owner-dashboard', { replace: true });
    }
  }, [isOwnerLoggedIn, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const ok = loginOwner(username, password);
    if (ok) {
      navigate('/owner-dashboard');
    } else {
      setError('Invalid demo owner username or password. Check the summary credentials.');
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-14">
      <div className="w-full max-w-md rounded-3xl border border-[#E2D6C5] bg-[#FAF6F0] p-8 shadow-md">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#163A6B] text-[#D8B782]">
          <ShieldCheck className="h-6 w-6" />
        </div>

        <h1 className="mt-4 text-center font-display text-3xl font-semibold text-[#1B1917]">
          Owner Portal Login
        </h1>
        <p className="mt-1.5 text-center text-xs text-[#5C554E]">
          {salonInfo.name} · {salonInfo.ownerName}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="owner-username"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C554E]"
            >
              Username
            </label>
            <input
              id="owner-username"
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter owner username"
              className="mt-1.5 w-full rounded-xl border border-[#E2D6C5] bg-white px-4 py-3 text-sm outline-none focus:border-[#163A6B]"
            />
          </div>

          <div>
            <label
              htmlFor="owner-password"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C554E]"
            >
              Password
            </label>
            <input
              id="owner-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="mt-1.5 w-full rounded-xl border border-[#E2D6C5] bg-white px-4 py-3 text-sm outline-none focus:border-[#163A6B]"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-[#B82030]/10 px-3.5 py-2.5 text-xs font-semibold text-[#B82030]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#163A6B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] transition hover:bg-[#0E2546]"
          >
            <LockKeyhole className="h-4 w-4 text-[#D8B782]" />
            Sign In to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
