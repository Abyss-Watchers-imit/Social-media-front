import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { login } from '../api/auth';
import { useUser } from '../context/UserContext';
import './AuthPage.css'; 

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setUser } = useUser();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email.trim() || !password.trim()) {
      return toast.error('Заполните email и пароль');
    }

    try {
    
      const data = await login(email, password);
      
      if (!data || !data.token || !data.user) {
        throw new Error('Сервер вернул некорректные данные');
      }

      localStorage.setItem('token', data.token);
      setUser(data.user);
      
      toast.success(`Добро пожаловать, ${data.user.name || 'друг'}!`);
      navigate('/feed');
      
    } catch (err) {
      toast.error(err.message || 'Не удалось войти');
    }
  };

  return (
    <div className="auth-wrapper">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2 className="auth-title">Вход</h2>
        
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          className="auth-input" 
        />
        
        <input 
          type="password" 
          placeholder="Пароль" 
          value={password} 
          onChange={e => setPassword(e.target.value)} 
          className="auth-input" 
        />
        
        <button type="submit" className="auth-button login-btn">
          Войти
        </button>
        
        <p className="auth-footer">
          Нет аккаунта? <Link to="/register" className="auth-link">Регистрация</Link>
        </p>
      </form>
    </div>
  );
}