# Blog Project 📝

A full-stack blog application built with **Laravel** (backend) and **React** (frontend), featuring a modern and responsive design for creating, viewing, and managing blog posts.

## 🚀 Features

- **Create Blog Posts**: Rich text editor for creating blog content with title, short description, images, and full description
- **View All Blogs**: Browse all published blog posts in a clean card-based layout
- **RESTful API**: Laravel backend with API endpoints for blog management
- **Modern UI**: React frontend with Tailwind CSS for responsive design
- **Toast Notifications**: User-friendly feedback system
- **Image Upload**: Support for blog post images

## 🛠️ Tech Stack

### Backend (Laravel)
- **Framework**: Laravel 10.x
- **PHP**: 8.1+
- **Database**: MySQL/PostgreSQL
- **Authentication**: Laravel Sanctum
- **API**: RESTful API architecture

### Frontend (React)
- **Framework**: React 19.x
- **Build Tool**: Vite 7.x
- **Styling**: Tailwind CSS 4.x
- **Routing**: React Router DOM 7.x
- **Rich Editor**: React Simple WYSIWYG
- **Language**: JavaScript (ES6+)

## 📁 Project Structure

```
Blog-Project/
├── Blog-Bekend/          # Laravel Backend
│   ├── app/
│   │   ├── Http/
│   │   │   └── Controllers/
│   │   │       └── BlogController.php
│   │   └── Models/
│   │       └── Blog.php
│   ├── routes/
│   │   └── api.php
│   ├── database/
│   │   └── migrations/
│   └── ...
├── blog-frontend/        # React Frontend
│   ├── src/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── components/
│   │   ├── BlogCard.jsx
│   │   ├── BlogPage.jsx
│   │   ├── CreatePage.jsx
│   │   └── Toast.jsx
│   └── ...
└── README.md
```

## 🔧 Installation & Setup

### Prerequisites
- PHP 8.1 or higher
- Composer
- Node.js 18+ and npm
- MySQL or PostgreSQL database

### Backend Setup (Laravel)

1. Navigate to the backend directory:
```bash
cd Blog-Bekend
```

2. Install PHP dependencies:
```bash
composer install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure your database in `.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=blog_db
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

5. Generate application key:
```bash
php artisan key:generate
```

6. Run database migrations:
```bash
php artisan migrate
```

7. Start the development server:
```bash
php artisan serve
```

The backend API will be available at `http://localhost:8000`

### Frontend Setup (React)

1. Navigate to the frontend directory:
```bash
cd blog-frontend
```

2. Install npm dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 🌐 API Endpoints

### Blog Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/AllBlog` | Get all blog posts |
| POST | `/api/Blog` | Create a new blog post |

### API Request Example

**Create Blog Post (POST `/api/Blog`)**
```json
{
  "title": "My First Blog Post",
  "shortDesc": "A brief description",
  "image": "image_url_or_base64",
  "description": "Full blog content...",
  "author": "John Doe"
}
```

## 🎨 Components

### Frontend Components

- **BlogCard**: Displays individual blog post preview
- **BlogPage**: Shows all blog posts in a grid layout
- **CreatePage**: Form for creating new blog posts with rich text editor
- **Toast**: Notification component for user feedback

## 📝 Database Schema

### Blogs Table
- `id` - Primary key
- `title` - Blog post title
- `shortDesc` - Short description/excerpt
- `image` - Blog post image URL
- `description` - Full blog content
- `author` - Author name
- `created_at` - Timestamp
- `updated_at` - Timestamp

## 🚀 Deployment

### Backend Deployment
1. Set `APP_ENV=production` in `.env`
2. Run `php artisan config:cache`
3. Run `php artisan route:cache`
4. Run `php artisan optimize`

### Frontend Deployment
1. Build the production bundle:
```bash
npm run build
```
2. Deploy the `dist` folder to your hosting service

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Adnan Asad**
- GitHub: [@Adnan-Asad1](https://github.com/Adnan-Asad1)

## 🙏 Acknowledgments

- Laravel Framework
- React Team
- Tailwind CSS
- Vite

---

**Happy Blogging! ✨**
