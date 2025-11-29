Техническая спецификация: Personal Blog with JWT Auth
1. Стек технологий
Backend

    Язык: Python 3.9+ (venv обязателен)

    Фреймворк: Django 4.x + Django REST Framework (DRF)

    Аутентификация: djangorestframework-simplejwt

    База данных: SQLite (для разработки) или PostgreSQL

    CORS: django-cors-headers

Frontend

    Язык: TypeScript

    Фреймворк: React (Vite)

    Роутинг: React Router DOM v6+

    HTTP Клиент: Axios (с интерцепторами)

    Стили: Tailwind CSS (рекомендуется) или CSS Modules

    Формы: React Hook Form

2. Архитектура БД (Backend Models)
User (Стандартная модель Django)

Используем встроенную django.contrib.auth.models.User.

    username (str)

    email (str)

    password (hash)

Post (Пост)

    id: Primary Key

    title: CharField (max 255)

    content: TextField

    author: ForeignKey -> User (on_delete=CASCADE)

    created_at: DateTimeField (auto_now_add=True)

    updated_at: DateTimeField (auto_now=True)

Comment (Комментарий)

    id: Primary Key

    text: TextField

    post: ForeignKey -> Post (on_delete=CASCADE, related_name='comments')

    author: ForeignKey -> User (on_delete=CASCADE)

    created_at: DateTimeField (auto_now_add=True)

3. API Endpoints (Backend)
Аутентификация
Метод	URL	Описание	Доступ
POST	/api/auth/register/	Регистрация нового пользователя	Все
POST	/api/auth/token/	Получение пары токенов (Login)	Все
POST	/api/auth/token/refresh/	Обновление Access токена	Все
Посты (Posts)
Метод	URL	Описание	Доступ
GET	/api/posts/	Список всех постов	Все
POST	/api/posts/	Создать пост	Authenticated
GET	/api/posts/{id}/	Детальная страница поста	Все
PUT	/api/posts/{id}/	Обновить пост	Owner / Admin
DELETE	/api/posts/{id}/	Удалить пост	Owner / Admin
Комментарии (Comments)
Метод	URL	Описание	Доступ
GET	/api/posts/{id}/comments/	Список комментов поста	Все
POST	/api/posts/{id}/comments/	Оставить комментарий	Authenticated
DEL	/api/comments/{id}/	Удалить комментарий	Owner / Admin
4. Логика прав доступа (Permissions)

В DRF необходимо создать кастомный пермишен IsOwnerOrReadOnly.
code Python

    
# permissions.py
from rest_framework import permissions

class IsOwnerOrReadOnly(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        # Чтение разрешено всем
        if request.method in permissions.SAFE_METHODS:
            return True
        # Запись только автору
        return obj.author == request.user

  

    ViewSets:

        PostViewSet: permission_classes = [IsAuthenticatedOrReadOnly, IsOwnerOrReadOnly]

        CommentViewSet: Аналогично.

5. Спецификация Frontend (React + TS)
Структура типов (TypeScript Interfaces)
code TypeScript

    
// types.ts

export interface User {
  id: number;
  username: string;
}

export interface Comment {
  id: number;
  text: string;
  author: User; // или просто author_username: string
  created_at: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  author: User;
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  access: string;
  refresh: string;
}

  

Структура маршрутов (Routing)

Используем react-router-dom.

    Public Routes:

        / — Главная (список постов).

        /post/:id — Просмотр поста и комментариев.

        /login — Вход.

        /register — Регистрация.

    Private Routes (Require Auth):

        Компонент-обертка <PrivateRoute />: Проверяет наличие токена. Если нет -> редирект на /login.

        /create-post — Создание поста.

        /edit-post/:id — Редактирование (проверка на автора также нужна на фронте, скрывать кнопку, если не автор).

Управление состоянием (Auth Context)

Рекомендуется использовать React Context API.

    AuthContext:

        user: User | null

        token: string | null

        login(data): функция запроса к API, сохраняет токен в localStorage.

        logout(): удаляет токен, сбрасывает стейт.

Axios Instance & Interceptors

Создать api.ts.

    При каждом запросе: брать токен из localStorage и добавлять в заголовок Authorization: Bearer <token>.

    При ошибке 401 (Unauthorized):

        Попытаться отправить Refresh token на /api/auth/token/refresh/.

        Если успешно: обновить access token и повторить исходный запрос.

        Если провал: разлогинить пользователя (redirect to login).

6. План разработки (Step-by-Step)
Этап 1: Backend Setup

    Инициализация Django проекта.

    Настройка БД и INSTALLED_APPS (rest_framework, corsheaders).

    Создание моделей Post, Comment.

    Настройка simplejwt в settings.py.

    Создание сериализаторов (PostSerializer, CommentSerializer, RegisterSerializer).

    Реализация ViewSets и роутинга (urls.py).

    Тестирование API через Postman (регистрация, получение токена, CRUD постов).

Этап 2: Frontend Setup & Auth

    Инициализация React + Vite + TS.

    Верстка страниц Login/Register.

    Настройка Axios instance.

    Реализация AuthContext (Login/Logout логика).

    Проверка: получение токена и его сохранение в localStorage.

Этап 3: Posts & Comments

    Создание главной страницы (вывод списка постов).

    Страница поста (Post Detail) + вывод комментариев.

    Создание формы "Добавить комментарий" (доступна только если user !== null).

    Страница создания поста (Защищенный роут).

    Логика удаления/редактирования (показывать кнопки только если user.id === post.author.id).

7. Пример JSON ответов

GET /api/posts/
code JSON

    
[
  {
    "id": 1,
    "title": "Изучаем React",
    "content": "Очень полезная статья...",
    "author": {
      "id": 5,
      "username": "admin"
    },
    "created_at": "2023-10-27T10:00:00Z"
  }
]

  

POST /api/auth/token/ (Request)
code JSON

    
{
  "username": "myuser",
  "password": "mypassword"
}

  

POST /api/auth/token/ (Response)
code JSON

    
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1..."
}

  