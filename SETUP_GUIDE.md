# Medical Learning Management System - Setup Guide

## 🏥 DMS Hospital Medical LMS

A comprehensive web application for medical professionals to complete their mandatory annual continuing education requirements.

## 🚀 Quick Start

### Prerequisites

- **Java 21** or higher
- **Node.js 18** or higher
- **PostgreSQL 13** or higher
- **Maven 3.6** or higher

### 1. Database Setup

1. **Install PostgreSQL** and create a database:
```sql
CREATE DATABASE medical_lms;
CREATE USER medical_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE medical_lms TO medical_user;
```

2. **Update database configuration** in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/medical_lms
spring.datasource.username=medical_user
spring.datasource.password=your_password
```

### 2. Backend Setup

1. **Navigate to the backend directory**:
```bash
cd backend
```

2. **Install dependencies and run**:
```bash
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### 3. Frontend Setup

1. **Navigate to the frontend directory**:
```bash
cd frontend
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## 🏗️ System Architecture

### Backend (Spring Boot)
- **Framework**: Spring Boot 3.5.5
- **Security**: JWT Authentication with Spring Security
- **Database**: PostgreSQL with JPA/Hibernate
- **Migration**: Flyway for database versioning
- **API**: RESTful APIs with comprehensive error handling

### Frontend (React)
- **Framework**: React 19 with Vite
- **Styling**: Tailwind CSS with custom medical theme
- **Routing**: React Router v6
- **State Management**: React Context API
- **HTTP Client**: Axios with interceptors
- **UI Components**: Custom medical-themed components

### Database Schema
- **Users**: Medical professionals with role-based access
- **Courses**: Structured learning modules with categories
- **Lessons**: Individual learning units within courses
- **Questions**: MCQ bank with explanations
- **Exams**: Timed assessments with multiple attempts
- **Certificates**: Digital certificates with verification
- **Progress Tracking**: User progress and completion status

## 🔐 Authentication & Authorization

### User Roles
- **ADMIN**: Full system access, user management, course creation
- **DOCTOR**: Access to courses, exams, and certificates
- **NURSE**: Access to courses, exams, and certificates

### Security Features
- JWT-based authentication
- Role-based access control
- Password encryption with BCrypt
- CORS configuration for cross-origin requests
- Request/response interceptors

## 📚 Core Features

### 1. User Management
- User registration and authentication
- Profile management with professional information
- Role-based access control
- User activity tracking

### 2. Course Management
- Course catalog with medical topics
- Structured learning modules
- Video lessons and interactive content
- Course prerequisites and learning paths
- Progress tracking per course

### 3. Assessment System
- Multiple-choice questions (MCQs)
- Timed examinations
- Practice tests and mock exams
- Instant feedback and explanations
- Minimum passing scores (80%)
- Retake policies for failed exams

### 4. Certification System
- Automatic certificate generation
- Digital certificates with verification codes
- PDF certificate download
- Certificate validity tracking
- Expiration date management

### 5. Administrative Features
- Admin dashboard with analytics
- User management and bulk operations
- Course content management
- Question bank management
- System settings and configuration

## 🎨 UI/UX Features

### Medical Theme
- Professional medical color scheme
- Clean, modern interface
- Responsive design for all devices
- Accessibility considerations
- Loading states and error handling

### User Experience
- Intuitive navigation
- Progress indicators
- Real-time notifications
- Search and filtering capabilities
- Mobile-friendly design

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/{id}` - Get course by ID
- `GET /api/courses/category/{categoryId}` - Get courses by category
- `GET /api/courses/search?keyword={keyword}` - Search courses

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users` - Get all users (Admin only)

### Exams
- `GET /api/exams` - Get available exams
- `POST /api/exams/{id}/start` - Start exam
- `POST /api/exams/{id}/submit` - Submit exam answers

### Certificates
- `GET /api/certificates` - Get user certificates
- `GET /api/certificates/{id}/download` - Download certificate
- `GET /api/certificates/verify/{code}` - Verify certificate

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the backend directory:
```env
JWT_SECRET=your-jwt-secret-key
JWT_EXPIRATION=86400000
DB_URL=jdbc:postgresql://localhost:5432/medical_lms
DB_USERNAME=medical_user
DB_PASSWORD=your_password
EMAIL_HOST=smtp.gmail.com
EMAIL_USERNAME=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

### Email Configuration
Update email settings in `application.properties` for notifications:
```properties
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your-email@gmail.com
spring.mail.password=your-app-password
```

## 🚀 Deployment

### Backend Deployment
1. Build the JAR file:
```bash
mvn clean package
```

2. Run the JAR:
```bash
java -jar target/medical-lms-0.0.1-SNAPSHOT.jar
```

### Frontend Deployment
1. Build for production:
```bash
npm run build
```

2. Serve the built files using a web server like Nginx or Apache

## 📝 Development Workflow

### Adding New Features
1. Create database migration in `backend/src/main/resources/db/migration/`
2. Add entity classes in `backend/src/main/java/com/dms/hospital/medicallms/entity/`
3. Create repository interfaces
4. Implement service layer
5. Add REST controllers
6. Update frontend components and pages
7. Test thoroughly

### Code Structure
```
backend/
├── src/main/java/com/dms/hospital/medicallms/
│   ├── entity/          # JPA entities
│   ├── repository/      # Data access layer
│   ├── service/         # Business logic
│   ├── controller/      # REST controllers
│   ├── dto/            # Data transfer objects
│   └── security/       # Security configuration
└── src/main/resources/
    ├── db/migration/   # Database migrations
    └── application.properties

frontend/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/         # Page components
│   ├── contexts/      # React contexts
│   ├── services/      # API services
│   └── assets/        # Static assets
└── public/            # Public assets
```

## 🧪 Testing

### Backend Testing
```bash
mvn test
```

### Frontend Testing
```bash
npm test
```

## 📞 Support

For technical support or questions about the Medical LMS system, please contact the development team.

## 🔄 Updates and Maintenance

### Regular Maintenance Tasks
1. Database backups
2. Security updates
3. Performance monitoring
4. User feedback collection
5. Feature enhancements

### Version Control
- Use Git for version control
- Follow semantic versioning
- Create feature branches for new development
- Use pull requests for code review

---

**Built with ❤️ for DMS Hospital Medical Professionals**
