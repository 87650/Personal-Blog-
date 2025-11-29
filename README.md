# Personal Blog with JWT Auth

Проект блога с аутентификацией через JWT токены. Backend на Django REST Framework, Frontend на React + TypeScript.

## Структура проекта

```
new4/
├── backend/          # Django REST Framework API
├── frontend/         # React + TypeScript приложение
└── apec.md          # Техническая спецификация
```

## Технологии

### Backend
- Python 3.9+
- Django 4.x
- Django REST Framework
- djangorestframework-simplejwt
- django-cors-headers
- SQLite (для разработки)

### Frontend
- React 19
- TypeScript
- Vite
- React Router DOM
- Axios
- React Hook Form
- Tailwind CSS

## Установка и запуск

### Backend

1. Перейдите в директорию backend:
```bash
cd backend
```

2. Активируйте виртуальное окружение:
```bash
source venv/bin/activate
```

3. Установите зависимости (если еще не установлены):
```bash
pip install -r requirements.txt
```

4. Выполните миграции (если еще не выполнены):
```bash
python manage.py migrate
```

5. Создайте суперпользователя (опционально):
```bash
python manage.py createsuperuser
```

6. Запустите сервер разработки:
```bash
python manage.py runserver
```

Backend будет доступен по адресу: http://localhost:8000

### Frontend

1. Перейдите в директорию frontend:
```bash
cd frontend
```

2. Установите зависимости (если еще не установлены):
```bash
npm install
```

3. Запустите сервер разработки:
```bash
npm run dev
```

Frontend будет доступен по адресу: http://localhost:5173

## API Endpoints

### Аутентификация
- `POST /api/auth/register/` - Регистрация нового пользователя
- `POST /api/auth/token/` - Получение пары токенов (Login)
- `POST /api/auth/token/refresh/` - Обновление Access токена
- `GET /api/auth/me/` - Получение информации о текущем пользователе

### Посты
- `GET /api/posts/` - Список всех постов
- `POST /api/posts/` - Создать пост (требуется аутентификация)
- `GET /api/posts/{id}/` - Детальная страница поста
- `PUT /api/posts/{id}/` - Обновить пост (только автор)
- `DELETE /api/posts/{id}/` - Удалить пост (только автор)

### Комментарии
- `GET /api/posts/{id}/comments/` - Список комментариев поста
- `POST /api/posts/{id}/comments/` - Оставить комментарий (требуется аутентификация)
- `DELETE /api/comments/{id}/` - Удалить комментарий (только автор)

## Функциональность

- ✅ Регистрация и вход пользователей
- ✅ JWT аутентификация с автоматическим обновлением токенов
- ✅ Создание, просмотр, редактирование и удаление постов
- ✅ Комментирование постов
- ✅ Защита маршрутов (приватные страницы)
- ✅ Проверка прав доступа (только автор может редактировать/удалять свои посты)

## Разработка

Проект полностью соответствует технической спецификации из файла `apec.md`.

