import React from 'react';
import { login } from '../api.js';

export default function LoginModal({ onClose, onSuccess }) {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const dialogRef = React.useRef(null);

  React.useEffect(() => {
    dialogRef.current?.showModal?.();
    return () => dialogRef.current?.close?.();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await login(username, password);
      onSuccess();
    } catch (e) {
      setError('Login failed');
    }
  }

  return (
    <dialog ref={dialogRef} aria-labelledby="login-title">
      <form onSubmit={handleSubmit} method="dialog">
        <h2 id="login-title">Admin Login</h2>
        {error && <p role="alert">{error}</p>}
        <label>
          <span>Username</span>
          <input value={username} onChange={(e) => setUsername(e.target.value)} required />
        </label>
        <label>
          <span>Password</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        <div style={{ display: 'flex', gap: '.5rem', marginTop: '.75rem' }}>
          <button type="submit">Sign in</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </dialog>
  );
}
