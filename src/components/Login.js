import React, { useState } from 'react';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('لطفا نام کاربری و رمز عبور را وارد کنید');
      return;
    }

    const success = onLogin(username, password);
    if (!success) {
      setError('ورود ناموفق بود');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>ورود به سیستم</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">نام کاربری</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="نام کاربری خود را وارد کنید"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">رمز عبور</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="رمز عبور خود را وارد کنید"
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="login-button">
            ورود
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
