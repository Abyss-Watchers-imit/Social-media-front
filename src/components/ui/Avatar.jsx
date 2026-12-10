import React from 'react';
import { User } from 'lucide-react';
import { getAvatarColor } from '../../utils/avatarColor';

export default function Avatar({ name, avatarUrl, size = 40 }) {
  const bgColor = getAvatarColor(name);
  const initial = name ? name.trim().charAt(0).toUpperCase() : null;

  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: '50%',
      backgroundColor: avatarUrl ? 'var(--bg-main)' : bgColor,
      color: '#fff', 
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      flexShrink: 0,
      fontWeight: 'bold',
      fontSize: size * 0.45, 
      userSelect: 'none',
      border: '1px solid rgba(128, 128, 128, 0.2)' 
    }}>
      {avatarUrl ? (
        <img src={avatarUrl} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : initial ? (
        initial
      ) : (
        <User size={size * 0.6} />
      )}
    </div>
  );
}