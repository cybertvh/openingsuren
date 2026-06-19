import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export default function AuthGate({ children }) {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => subscription.unsubscribe();
  }, []);

  if (session === undefined) return null;
  if (!session) return <LoginScreen />;
  return children;
}

function LoginScreen() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithOtp({ email });
    setLoading(false);
    if (error) setError(error.message);
    else setSent(true);
  }

  if (sent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center">
          <p className="text-gray-700 font-medium">Controleer uw e-mail</p>
          <p className="text-gray-500 text-sm mt-1">
            We stuurden een inloglink naar <span className="font-medium">{email}</span>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full max-w-xs">
        <h1 className="text-xl font-semibold text-gray-900">Winkel openingsuren</h1>
        <p className="text-sm text-gray-500 -mt-1">Vul uw e-mailadres in om aan te melden.</p>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="uw@email.be"
          required
          className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-open-mid/40"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 rounded-md bg-open text-white text-sm font-medium hover:bg-open-mid disabled:opacity-50"
        >
          {loading ? 'Versturen…' : 'Stuur inloglink'}
        </button>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </form>
    </div>
  );
}
