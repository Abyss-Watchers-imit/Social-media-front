import React from 'react';
import { User, Mail } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import styles from './ProfileHeader.module.css';

export default function ProfileHeader() {
  const { user } = useUser();

  return (
    <div className={styles.header}>
      <div className={styles.avatarWrap}>
        {user?.avatar
          ? <img src={user.avatar} alt="Avatar" className={styles.avatarImg} />
          : <User size={48} />}
      </div>
      <div className={styles.info}>
        <h1 className={styles.name}>
          {user?.name || 'Гость'}
        </h1>
        {user?.email && (
          <div className={styles.email}>
            <Mail size={16} /> {user.email}
          </div>
        )}
      </div>
    </div>
  );
}