import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Plus, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { getPosts, createPost } from '../api/posts';
import { compressImage } from '../utils/compressImage';
import { useUser } from '../context/UserContext';
import PostCard from '../components/feed/PostCard'; 
import styles from './FeedPage.module.css';

export default function FeedPage() {
  const { user } = useUser();
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newText, setNewText] = useState('');
  const [newImageFile, setNewImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const fileInputRef = useRef(null);

  const loadPosts = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await getPosts();
      setPosts(data);
    } catch (err) {
      toast.error(err.message || 'Не удалось загрузить ленту');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { 
    loadPosts(); 
  }, [loadPosts]);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      setIsCompressing(true);
      const compressed = await compressImage(file);
      setNewImageFile(compressed);
      setPreviewUrl(URL.createObjectURL(compressed));
    } catch {
      toast.error('Не удалось обработать картинку');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleRemoveImage = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setNewImageFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAddPost = async () => {
    const isEmpty = !newText.trim() && !newImageFile;
    if (isEmpty || isCompressing) return;

    try {
      setSubmitting(true);
      const newPost = await createPost(newText, newImageFile);
      setPosts(currentPosts => [newPost, ...currentPosts]);
      
      setNewText('');
      handleRemoveImage();
      setIsFormOpen(false);
      toast.success('Пост опубликован!');
    } catch (err) {
      toast.error(err.message || 'Ошибка публикации');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdatePost = (updatedPost) => {
    setPosts(current => current.map(p => 
      p._id === updatedPost._id ? updatedPost : p
    ));
  };

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.skeleton} />
        <div className={styles.skeleton} />
        <div className={styles.skeleton} />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <button className={styles.createBtn} onClick={() => setIsFormOpen(!isFormOpen)}>
        {isFormOpen ? <><X size={20} /> Отменить</> : <><Plus size={20} /> Создать пост</>}
      </button>

      {isFormOpen && (
        <div className={styles.form}>
          <textarea
            className={styles.textarea}
            placeholder="О чем вы думаете?"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
          
          <input
            type="file" accept="image/*" ref={fileInputRef}
            onChange={handleFileChange} className={styles.fileInput}
            disabled={isCompressing}
          />

          {isCompressing ? (
            <button className={styles.attachBtn} disabled>
              <Loader2 size={20} className={styles.spinner} /> Загрузка...
            </button>
          ) : !previewUrl ? (
            <button className={styles.attachBtn} onClick={() => fileInputRef.current.click()}>
              <ImageIcon size={20} /> Прикрепить картинку
            </button>
          ) : (
            <div className={styles.previewWrap}>
              <img src={previewUrl} alt="Preview" className={styles.preview} />
              <button className={styles.removeImg} onClick={handleRemoveImage}>
                <X size={14} />
              </button>
            </div>
          )}

          <button
            className={styles.submitBtn}
            onClick={handleAddPost}
            disabled={submitting || isCompressing}
          >
            {submitting ? 'Публикация...' : 'Опубликовать'}
          </button>
        </div>
      )}

      {posts.map(post => (
        <PostCard 
          key={post._id} 
          post={post} 
          user={user} 
          onUpdatePost={handleUpdatePost}
          onReload={loadPosts}
        />
      ))}
    </div>
  );
}