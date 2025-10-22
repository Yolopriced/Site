# API Contracts для Титул строй

## Текущее состояние (Mock данные)

### Mock данные в `/app/frontend/src/data/mock.js`:
- `companyInfo` - информация о компании
- `services` - список услуг (4 услуги)
- `whyUs` - почему выбирают нас (4 причины)
- `advantages` - преимущества (6 пунктов)
- `team` - команда (4 члена)
- `testimonials` - отзывы (4 отзыва)
- `projects` - проекты (6 проектов)

### Форма заявки:
Сейчас: сохраняет данные в `localStorage`
Поля формы:
- `name` (обязательное)
- `phone` (обязательное)
- `email` (опциональное)
- `message` (опциональное)

---

## Backend API Endpoints

### 1. POST /api/contact-requests
**Создание заявки от клиента**

Request Body:
```json
{
  "name": "string (required)",
  "phone": "string (required)",
  "email": "string (optional)",
  "message": "string (optional)"
}
```

Response (201):
```json
{
  "id": "string",
  "name": "string",
  "phone": "string",
  "email": "string",
  "message": "string",
  "created_at": "datetime",
  "status": "new"
}
```

### 2. GET /api/contact-requests
**Получение всех заявок (для админки в будущем)**

Response (200):
```json
[
  {
    "id": "string",
    "name": "string",
    "phone": "string",
    "email": "string",
    "message": "string",
    "created_at": "datetime",
    "status": "new|in_progress|completed"
  }
]
```

---

## MongoDB Collections

### Collection: `contact_requests`
```javascript
{
  _id: ObjectId,
  name: String (required),
  phone: String (required),
  email: String (optional),
  message: String (optional),
  created_at: DateTime (default: now),
  status: String (enum: ['new', 'in_progress', 'completed'], default: 'new')
}
```

---

## Frontend Integration Points

### 1. ContactForm Component (`/app/frontend/src/components/ContactForm.jsx`)

**Что нужно изменить:**
- Заменить `localStorage` на API вызов
- Импортировать `axios` и `BACKEND_URL`
- Обработка ошибок API

**Текущий код (строка ~17-31):**
```javascript
const handleSubmit = (e) => {
  e.preventDefault();
  
  // Mock form submission - save to localStorage
  const submissions = JSON.parse(localStorage.getItem('submissions') || '[]');
  const newSubmission = {
    ...formData,
    id: Date.now(),
    date: new Date().toISOString()
  };
  submissions.push(newSubmission);
  localStorage.setItem('submissions', JSON.stringify(submissions));
  
  toast.success('Заявка отправлена!', {
    description: 'Мы свяжемся с вами в ближайшее время'
  });
  
  setFormData({ name: '', phone: '', email: '', message: '' });
  onClose();
};
```

**Новый код (с backend интеграцией):**
```javascript
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    await axios.post(`${API}/contact-requests`, formData);
    
    toast.success('Заявка отправлена!', {
      description: 'Мы свяжемся с вами в ближайшее время'
    });
    
    setFormData({ name: '', phone: '', email: '', message: '' });
    onClose();
  } catch (error) {
    toast.error('Ошибка при отправке заявки', {
      description: 'Попробуйте еще раз или позвоните нам'
    });
    console.error('Error submitting form:', error);
  }
};
```

---

## Backend Implementation Plan

### Файлы для создания/изменения:

1. **`/app/backend/server.py`**
   - Добавить маршруты `/api/contact-requests` (POST, GET)
   - Добавить модель Pydantic для ContactRequest

2. **MongoDB**
   - Использовать существующее подключение к MongoDB
   - Создать коллекцию `contact_requests`

---

## Testing Checklist

### Frontend Testing:
- [ ] Форма открывается при клике на кнопку
- [ ] Валидация обязательных полей
- [ ] Toast уведомления работают
- [ ] Форма закрывается после успешной отправки
- [ ] Обработка ошибок API

### Backend Testing:
- [ ] POST /api/contact-requests создает запись в БД
- [ ] GET /api/contact-requests возвращает все записи
- [ ] Валидация входных данных
- [ ] Правильные HTTP статус коды
