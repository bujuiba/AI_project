import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ phone: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const resp = await api.post('/users/login', form);
      if (resp.data.code === 'success') {
        localStorage.setItem('token', resp.data.data.token);
        localStorage.setItem('user', JSON.stringify(resp.data.data.user));
        navigate('/');
      } else {
        setError(resp.data.message);
      }
    } catch (err) {
      setError('登录失败，请重试');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>用户登录</h2>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>手机号</label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              style={styles.input}
              placeholder="请输入手机号"
              required
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>密码</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              style={styles.input}
              placeholder="请输入密码"
              required
            />
          </div>
          <button type="submit" style={styles.button}>
            登录
          </button>
        </form>
        <p style={styles.footer}>
          没有账号？<a href="/register" style={styles.link}>去注册</a>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 'calc(100vh - 200px)',
  },
  box: {
    width: '400px',
    padding: '2rem',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    backgroundColor: 'white',
  },
  title: {
    textAlign: 'center',
    marginBottom: '1.5rem',
  },
  error: {
    color: '#e74c3c',
    backgroundColor: '#ffe6e6',
    padding: '0.5rem',
    borderRadius: '4px',
    marginBottom: '1rem',
  },
  field: {
    marginBottom: '1rem',
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    boxSizing: 'border-box',
  },
  button: {
    width: '100%',
    padding: '0.75rem',
    backgroundColor: '#4a90e2',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer',
  },
  footer: {
    textAlign: 'center',
    marginTop: '1rem',
  },
  link: {
    color: '#4a90e2',
    textDecoration: 'none',
  },
};
