import React, { useState, useEffect } from 'react';

const API_BASE = '/api';

function AuthForm({ mode, onSubmit, onSwitchMode, error, loading }) {
  const isLogin = mode === 'login';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, email, password });
  };

  return (
    <div className="card">
      <h1>{isLogin ? 'Log in' : 'Create your account'}</h1>
      <p className="subtitle">
        {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
        <button type="button" className="link-button" onClick={onSwitchMode}>
          {isLogin ? 'Sign up' : 'Log in'}
        </button>
      </p>

      <form onSubmit={handleSubmit} noValidate>
        {!isLogin && (
          <label className="field">
            <span>Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              required
              autoComplete="name"
            />
          </label>
        )}

        <label className="field">
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            autoComplete="email"
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            required
            minLength={6}
            autoComplete={isLogin ? 'current-password' : 'new-password'}
          />
        </label>

        {error && <div className="error">{error}</div>}

        <button type="submit" className="submit-button" disabled={loading}>
          {loading ? 'Please wait…' : isLogin ? 'Log in' : 'Sign up'}
        </button>
      </form>
    </div>
  );
}

function Dashboard({ user, onLogout }) {
  return (
    <div className="card">
      <h1>Welcome, {user.name} 👋</h1>
      <p className="subtitle">You're logged in as {user.email}</p>
      <button className="submit-button" onClick={onLogout}>
        Log out
      </button>
    </div>
  );
}

export default function App() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(!!token);

  // On load, if we have a stored token, verify it and fetch the user
  useEffect(() => {
    if (!token) {
      setCheckingSession(false);
      return;
    }
    fetch(`${API_BASE}/me`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem('token');
        setToken(null);
      })
      .finally(() => setCheckingSession(false));
  }, [token]);

  const handleSubmit = async ({ name, email, password }) => {
    setError('');
    setLoading(true);
    try {
      const endpoint = mode === 'login' ? 'login' : 'register';
      const res = await fetch(`${API_BASE}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          mode === 'login' ? { email, password } : { name, email, password }
        )
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUser(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const switchMode = () => {
    setError('');
    setMode((m) => (m === 'login' ? 'register' : 'login'));
  };

  if (checkingSession) {
    return (
      <div className="page">
        <div className="card">
          <p className="subtitle">Loading…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      {user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <AuthForm
          mode={mode}
          onSubmit={handleSubmit}
          onSwitchMode={switchMode}
          error={error}
          loading={loading}
        />
      )}
    </div>
  );
}
