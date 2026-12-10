import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import ProfileHeader from '../components/profile/ProfileHeader';
import { useUser } from '../context/UserContext';
import { getPosts } from '../api/posts';
import PostCard from '../components/feed/PostCard';
import './ProfilePage.css'; 

export default function ProfilePage() {
  const { user } = useUser();
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMyPosts = async () => {
      setIsLoading(true);
      try {
        const allPosts = await getPosts();
        setPosts(allPosts.filter(p => p.author?.name === user?.name));
      } catch (err) {
        toast.error('Не удалось загрузить ваши посты');
      } finally {
        setIsLoading(false);
      }
    };

    if (user) fetchMyPosts();
    else setIsLoading(false);
  }, [user]);

  const handleUpdatePost = (updatedPost) => {
    setPosts(current => current.map(p => p._id === updatedPost._id ? updatedPost : p));
  };

  return (
    <div className="profile-container">
      <div className="profile-header-card">
        <ProfileHeader />
      </div>

      <div>
        <h2 className="profile-title">Мои посты</h2>
        
        {isLoading ? (
          <div className="profile-loading">Загрузка постов...</div>
        ) : posts.length === 0 ? (
          <div className="profile-empty">Вы пока не написали ни одного поста.</div>
        ) : (
          <div className="profile-posts-list">
            {posts.map(post => (
              <PostCard 
                key={post._id} 
                post={post} 
                user={user} 
                onUpdatePost={handleUpdatePost}
                onReload={() => window.location.reload()}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}