import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { message } from 'antd';
import { register } from '../../store/actions/authActions';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import logoImage from '../../assets/logoTodo.png';
import '../Login/Login.css';

const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [messageApi, contextHolder] = message.useMessage();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validasi
    if (!name || !email || !password) {
      messageApi.error('Semua field harus diisi');
      return;
    }
    
    if (name.length < 3) {
      messageApi.warning('Nama minimal 3 karakter');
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
    
    dispatch(register(name, email, password) as any);
    messageApi.success('Registrasi berhasil!');
    navigate('/dashboard');
  };

  return (
    <>
      {contextHolder}
      <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">
          <img src={logoImage} alt="Todo Logo" className="logo" />
        </div>
        
        <h2 className="auth-title">Welcome, let's create an account</h2>
        <p className="auth-subtitle">Create a new account to get all the apps features that you need</p>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <Input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={setName}
            />
          </div>
          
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
            Continue
          </Button>
        </form>
        
        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </div>
    </div>
    </>
  );
};

export default Register;
