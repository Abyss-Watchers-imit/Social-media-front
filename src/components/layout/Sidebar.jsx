import React from 'react';
import Avatar from '../ui/Avatar';
import { NavLink, useNavigate } from 'react-router-dom';
import { User, Newspaper, LogOut } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import './Sidebar.css';

export default function Sidebar() {
  const { user, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <aside className="sidebar-area">
      <div className="sidebar-user">
        <Avatar name={user?.name} avatarUrl={user?.avatar} size={32} />
        <span className="user-name">{user?.name || 'Гость'}</span>
      </div>
      <nav className="sidebar-nav">
        <NavLink to="/profile" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <User size={18} /> Профиль
        </NavLink>
        <NavLink to="/feed" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Newspaper size={18} /> Лента
        </NavLink>
        <button onClick={handleLogout} className="nav-link nav-link-btn">
          <LogOut size={18} /> Выйти
        </button>
      </nav>
    </aside>
  );
}