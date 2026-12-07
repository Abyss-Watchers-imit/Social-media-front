import { apiRequest } from './client';
import { getMe } from './auth';
const POSTS_KEY = 'mock_posts';

function loadPosts() {
  const raw = localStorage.getItem(POSTS_KEY);
  if (!raw) {
    localStorage.setItem(POSTS_KEY, JSON.stringify(DEFAULT_POSTS));
    return [...DEFAULT_POSTS];
  }
  const posts = JSON.parse(raw).map(p => ({
    likedBy: [],
    comments: [],
    ...p,
  }));
  return posts;
}

function savePosts(posts) {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

const delay = (ms = 300) => new Promise(res => setTimeout(res, ms));

function getCurrentUser() {
  const token = localStorage.getItem('token');
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token));
    const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
    return users.find(u => u.id === payload.id) || null;
  } catch {
    return null;
  }
}


function mapGoPostToUI(p) {
  return {
    _id: p.post_id,
    author: {
      id: p.author,
      name: p.author,
      avatar: null,
    },
    text: p.content,
    imageUrl: p.image_url || null,
    likes: p.likes || 0,
    likedBy: [],
    comments: (p.comments || []).map(c => ({
      _id: c.comment_id,
      author: {
        id: c.author,
        name: c.author,
        avatar: null,
      },
      text: c.content,
      createdAt: c.created_at,
    })),
    createdAt: new Date().toISOString(),
  };
}

export async function addComment(postId, text) {
  const c = await apiRequest(`/posts/${postId}/comments`, {
    method: 'POST',
    body: { content: text },
  });

  return {
    _id: c.comment_id,
    author: {
      id: c.author,
      name: c.author,
      avatar: null,
    },
    text: c.content,
    createdAt: c.created_at,
  };
}


function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export async function getPosts() {
  const posts = await apiRequest('/feed');
  return (posts || []).map(mapGoPostToUI);
}

export async function uploadImage(file) {
  const formData = new FormData();
  const filename = file.name || 'image.jpg';
  formData.append('image', file, filename);

  const data = await apiRequest('/upload', {
    method: 'POST',
    body: formData,
  });

  if (!data?.image_url) {
    throw new Error('Сервер не вернул ссылку на изображение');
  }

  return data.image_url;
}


export async function createPost(text, imageFile = null) {
  const me = await getMe();
  const authorName = me?.name || 'Гость';

  let imageUrl = null;
  if (imageFile) {
    imageUrl = await uploadImage(imageFile);
  }

  const created = await apiRequest('/posts', {
    method: 'POST',
    body: {
      author: authorName,
      content: text,
      image_url: imageUrl,
    },
  });

  return mapGoPostToUI(created);
}

export async function toggleLike(postId) {
  const data = await apiRequest(`/posts/${postId}/like`, {
    method: 'POST',
  });
  return { likes: data.likes, likedBy: [] };
}
