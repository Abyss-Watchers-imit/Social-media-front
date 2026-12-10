import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { register } from '../api/auth';
import { useUser } from '../context/UserContext';
import './AuthPage.css';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setUser } = useUser();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) return toast.error('Заполните все поля');
    try {
      const { token, user } = await register(name, email, password);
      localStorage.setItem('token', token);
      setUser(user);
      toast.success('Аккаунт создан!');
      navigate('/feed');
    } catch (err) { toast.error(err.message || 'Ошибка'); }
  };

  return (
    <div className="auth-wrapper">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2 className="auth-title">Регистрация</h2>
        <input placeholder="Имя" value={name} onChange={e => setName(e.target.value)} className="auth-input" />
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="auth-input" />
        <input type="password" placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} className="auth-input" />
        <button type="submit" className="auth-button register-btn">Зарегистрироваться</button>
        <p className="auth-footer">Уже есть аккаунт? <Link to="/login" className="auth-link">Войти</Link></p>
      </form>
    </div>
  );
}