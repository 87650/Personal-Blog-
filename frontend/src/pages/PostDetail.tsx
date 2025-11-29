import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import api from '../api';
import type { Post, Comment } from '../types';

export const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const { register, handleSubmit, reset, formState: { errors } } = useForm<{ text: string }>();

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await api.get<Post>(`/posts/${id}/`);
      setPost(response.data);
    } catch (error) {
      console.error('Ошибка загрузки поста:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const response = await api.get<Comment[]>(`/posts/${id}/comments/`);
      setComments(response.data);
    } catch (error) {
      console.error('Ошибка загрузки комментариев:', error);
    }
  };

  const onSubmitComment = async (data: { text: string }) => {
    try {
      setError('');
      const response = await api.post<Comment>(`/posts/${id}/comments/`, data);
      setComments([...comments, response.data]);
      reset();
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Ошибка добавления комментария');
    }
  };

  const handleDeletePost = async () => {
    if (!window.confirm('Вы уверены, что хотите удалить этот пост?')) {
      return;
    }
    try {
      await api.delete(`/posts/${id}/`);
      navigate('/');
    } catch (error) {
      console.error('Ошибка удаления поста:', error);
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    if (!window.confirm('Вы уверены, что хотите удалить этот комментарий?')) {
      return;
    }
    try {
      await api.delete(`/comments/${commentId}/`);
      setComments(comments.filter(c => c.id !== commentId));
    } catch (error) {
      console.error('Ошибка удаления комментария:', error);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Загрузка...</div>;
  }

  if (!post) {
    return <div className="text-center py-12">Пост не найден</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="text-xl font-bold text-gray-900">
                Мой Блог
              </Link>
            </div>
            <div className="flex items-center">
              <Link to="/" className="text-gray-700 hover:text-gray-900">
                Назад к постам
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <article className="bg-white shadow rounded-lg p-6 mb-6">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-3xl font-bold text-gray-900">{post.title}</h1>
              {user && user.id === post.author.id && (
                <div className="flex space-x-2">
                  <Link
                    to={`/edit-post/${post.id}`}
                    className="text-indigo-600 hover:text-indigo-800"
                  >
                    Редактировать
                  </Link>
                  <button
                    onClick={handleDeletePost}
                    className="text-red-600 hover:text-red-800"
                  >
                    Удалить
                  </button>
                </div>
              )}
            </div>
            <div className="prose max-w-none">
              <p className="text-gray-700 whitespace-pre-wrap">{post.content}</p>
            </div>
            <div className="mt-4 flex items-center text-sm text-gray-500">
              <span>Автор: {post.author.username}</span>
              <span className="ml-4">
                Создан: {new Date(post.created_at).toLocaleDateString('ru-RU')}
              </span>
              {post.updated_at !== post.created_at && (
                <span className="ml-4">
                  Обновлен: {new Date(post.updated_at).toLocaleDateString('ru-RU')}
                </span>
              )}
            </div>
          </article>

          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Комментарии</h2>

            {user && (
              <form onSubmit={handleSubmit(onSubmitComment)} className="mb-6">
                {error && (
                  <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                  </div>
                )}
                <div>
                  <textarea
                    {...register('text', { required: 'Текст комментария обязателен' })}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Напишите комментарий..."
                  />
                  {errors.text && (
                    <p className="mt-1 text-sm text-red-600">{errors.text.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                >
                  Добавить комментарий
                </button>
              </form>
            )}

            <div className="space-y-4">
              {comments.length === 0 ? (
                <p className="text-gray-500">Пока нет комментариев</p>
              ) : (
                comments.map((comment) => (
                  <div key={comment.id} className="border-b border-gray-200 pb-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="text-gray-700">{comment.text}</p>
                        <div className="mt-2 flex items-center text-sm text-gray-500">
                          <span>{comment.author.username}</span>
                          <span className="ml-4">
                            {new Date(comment.created_at).toLocaleDateString('ru-RU')}
                          </span>
                        </div>
                      </div>
                      {user && user.id === comment.author.id && (
                        <button
                          onClick={() => handleDeleteComment(comment.id)}
                          className="text-red-600 hover:text-red-800 ml-4"
                        >
                          Удалить
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

