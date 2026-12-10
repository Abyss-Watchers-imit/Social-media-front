import React, { useState } from 'react';
import Avatar from '../ui/Avatar';
import { Heart, MessageCircle, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { toggleLike, addComment } from '../../api/posts';
import { timeAgo } from '../../utils/time';
import styles from './PostCard.module.css'; 

export default function PostCard({ post, user, onUpdatePost, onReload }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [commentLoading, setCommentLoading] = useState(false);

  const likedBy = post.likedBy || []; 
  const isLiked = user ? likedBy.includes(user.id) : false;
  const commentsCount = post.comments?.length || 0;

  const handleLike = async () => {
    if (!user) return; 

    const newLikedBy = isLiked ? likedBy.filter(id => id !== user.id) : [...likedBy, user.id];

    onUpdatePost({ ...post, likedBy: newLikedBy });

    try {
      const result = await toggleLike(post._id);
      onUpdatePost({ ...post, likedBy: newLikedBy, likes: result.likes });
    } catch (error) {
      onReload(); 
      toast.error('Не удалось поставить лайк');
    }
  };

  const handleAddComment = async () => {
    if (!commentText.trim()) return;

    try {
      setCommentLoading(true);
      const newComment = await addComment(post._id, commentText);
      
      const updatedComments = [...(post.comments || []), newComment];
      onUpdatePost({ ...post, comments: updatedComments });
      
      setCommentText(''); 
    } catch (error) {
      toast.error('Не удалось отправить комментарий');
    } finally {
      setCommentLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddComment();
    }
  };

  return (
    <article className={styles.post}>
      
      <header className={styles.postHeader}>
        <Avatar name={post.author?.name} avatarUrl={post.author?.avatar} size={40} />
        <strong className={styles.authorName}>{post.author?.name || 'Аноним'}</strong>
      </header>

      {post.imageUrl && (
        <img 
          src={post.imageUrl} 
          alt="" 
          className={styles.postImage} 
          loading="lazy" 
          onError={(e) => e.target.style.display = 'none'} 
        />
      )}
      
      {post.text && <p className={styles.postText}>{post.text}</p>}
      <footer className={styles.postFooter}>
        <div className={styles.actions}>
          
          <span 
            className={`${styles.action} ${isLiked ? styles.liked : ''}`} 
            onClick={handleLike}
          >
            <Heart size={18} fill={isLiked ? '#ff4d6d' : 'none'} /> {post.likes}
          </span>
          
          <span 
            className={styles.action} 
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <MessageCircle size={18} /> {commentsCount}
          </span>
          
        </div>
        
        {post.createdAt && <span className={styles.time}>{timeAgo(post.createdAt)}</span>}
      </footer>

      {isExpanded && (
        <div className={styles.commentsBlock}>
          
          <div className={styles.commentsList}>
            {commentsCount === 0 ? (
              <div className={styles.noComments}>Пока нет комментариев</div>
            ) : (
              post.comments.map(c => (
                <div key={c._id} className={styles.comment}>
                  <Avatar name={c.author?.name} avatarUrl={c.author?.avatar} size={28} />
                  
                  <div className={styles.commentBody}>
                    <div className={styles.commentAuthor}>{c.author?.name || 'Аноним'}</div>
                    <p className={styles.commentText}>{c.text}</p>
                    {c.createdAt && <div className={styles.commentTime}>{timeAgo(c.createdAt)}</div>}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className={styles.commentForm}>
            <input
              className={styles.commentInput}
              placeholder="Написать комментарий..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button 
              className={styles.commentSubmit} 
              onClick={handleAddComment} 
              disabled={!commentText.trim() || commentLoading}
            >
              <Send size={16} />
            </button>
          </div>

        </div>
      )}
    </article>
  );
}