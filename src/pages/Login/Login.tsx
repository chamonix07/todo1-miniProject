import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { message } from 'antd';
import { login } from '../../store/actions/authActions';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import logoImage from '../../assets/logoTodo.png';
import './Login.css';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [messageApi, contextHolder] = message.useMessage();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validasi
    if (!email || !password) {
      messageApi.error('Email dan password harus diisi');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      messageApi.error('Format email tidak valid');
      return;
    }
    
    if (password.length < 8) {
      messageApi.warning('Password minimal 8 karakter');
      return;
    }
    
    const success = await dispatch(login(email, password) as any);
    
    if (success) {
      messageApi.success('Login berhasil!');
      navigate('/dashboard');
    } else {
      messageApi.error('Email atau password salah.');
    }
  };

  return (
    <>
      {contextHolder}
      <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">
          <img src={logoImage} alt="Todo Logo" className="logo" />
        </div>
        
        <h2 className="auth-title">Welcome, let's Login</h2>
        <p className="auth-subtitle">Where login can get to your most recent todos</p>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <Input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={setEmail}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <Input
              type="password"
              placeholder="Must be at least 8 characters"
              value={password}
              onChange={setPassword}
            />
          </div>
          
          <Button type="submit" variant="primary" className="auth-button">
            Login
          </Button>
        </form>
        
        <p className="auth-footer">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
    </>
  );
};

export default Login;
