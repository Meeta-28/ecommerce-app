import React, { useState, useContext } from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post('/auth/login', { email, password });

      // Save user info & token from backend
      login({
        token: res.data.token,
        userId: res.data.userId,
        username: res.data.username,
        email: res.data.email,
      });

      navigate('/');
    } catch (e) {
      console.error(e.response?.data || e.message);
      alert(e.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-labelledby="loginTitle">
      <h2 id="loginTitle">Login</h2>
      <input
        type="email"
        placeholder="Email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
      <small style={{ textAlign: 'center', opacity: 0.8, marginTop: 8 }}>
        Don’t have an account? <a href="/signup">Signup</a>
      </small>
    </form>
  );
};

export default Login;
