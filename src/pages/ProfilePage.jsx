import React, { useState, useEffect } from 'react';
import { User, Heart, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import ProfileHeader from '../components/profile/ProfileHeader';
import { useUser } from '../context/UserContext';
import { getPosts } from '../api/posts';
import { timeAgo } from '../utils/time';

export default function ProfilePage() {
  const { user } = useUser();
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMyPosts = async () => {
      setIsLoading(true);
      try {
        const allPosts = await getPosts();
        
        const myPosts = allPosts.filter(p => p.author?.name === user?.name);
        setPosts(myPosts);
      } catch (err) {
        toast.error('Не удалось загрузить ваши посты');
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      fetchMyPosts();
    } else {
      setIsLoading(false);
    }
  }, [user]);

  return (
    <div style={{
      width: '100%',
      maxWidth: '700px',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    }}>
      
      <div style={{
        backgroundColor: 'var(--bg-card)',
        borderRadius: '8px',
        padding: '24px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
      }}>
        <ProfileHeader />
      </div>

     
      <div>
        <h2 style={{ marginBottom: '16px', fontSize: '20px' }}>Мои посты</h2>
        
        {isLoading ? (
          <div style={{ textAlign: 'center', opacity: 0.7 }}>Загрузка постов...</div>
        ) : posts.length === 0 ? (
          <div style={{ textAlign: 'center', opacity: 0.7, padding: '20px', backgroundColor: 'var(--bg-card)', borderRadius: '8px' }}>
            Вы пока не написали ни одного поста.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {posts.map(post => (
              <article key={post._id} style={{
                backgroundColor: 'var(--bg-card)',
                borderRadius: '8px',
                padding: '16px',
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--bg-card)', color: 'var(--text-main)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <User size={20} />
                  </div>
                  <strong>{user?.name}</strong>
                </div>

                {post.imageUrl && (
                  <img src={post.imageUrl} alt="" style={{ width: '100%', borderRadius: '6px', marginBottom: '12px' }} />
                )}
                
                <p style={{ margin: '0 0 12px 0', fontSize: '15px' }}>{post.text}</p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: 0.8, fontSize: '14px' }}>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Heart size={16} /> {post.likes}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MessageCircle size={16} /> {post.comments?.length || 0}
                    </span>
                  </div>
                  <span style={{ fontSize: '12px' }}>{timeAgo(post.createdAt)}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}