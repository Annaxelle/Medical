# 🏥 Medical Learning Management System (LMS)

## DMS Hospital - Professional Medical Education Platform

A comprehensive web application designed specifically for DMS Hospital to enable medical professionals (doctors and nurses) to complete their mandatory annual continuing education requirements through online learning and testing.

![Medical LMS](https://img.shields.io/badge/Medical-LMS-blue)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.5-green)
![React](https://img.shields.io/badge/React-19-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-13-blue)

## 🎯 Project Overview

### Purpose
Enable doctors and nurses at DMS Hospital to complete annual certification requirements through a modern, user-friendly online learning platform.

### Key Features
- **User Management**: Role-based access for Admin, Doctor, and Nurse roles
- **Course Management**: Comprehensive medical course catalog with structured learning modules
- **Assessment System**: MCQ-based examinations with instant feedback
- **Certification System**: Automatic certificate generation with verification codes
- **Admin Dashboard**: Complete administrative control and analytics
- **Mobile Responsive**: Works seamlessly on desktop and mobile devices

## 🚀 Quick Start

### Prerequisites
- Java 21+
- Node.js 18+
- PostgreSQL 13+
- Maven 3.6+

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd medical-lms
```

2. **Set up the database**
```sql
CREATE DATABASE medical_lms;
CREATE USER medical_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE medical_lms TO medical_user;
```

3. **Configure the backend**
Update `backend/src/main/resources/application.properties` with your database credentials.

4. **Start the backend**
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

5. **Start the frontend**
```bash
cd frontend
npm install
npm run dev
```

6. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:8080

## 🏗️ System Architecture

### Technology Stack

#### Backend
- **Spring Boot 3.5.5** - Main framework
- **Spring Security** - Authentication and authorization
- **JWT** - Token-based authentication
- **PostgreSQL** - Primary database
- **JPA/Hibernate** - ORM
- **Flyway** - Database migrations
- **Maven** - Dependency management

#### Frontend
- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Lucide React** - Icon library

### Database Schema

The system includes comprehensive database design with the following key entities:

- **Users**: Medical professionals with role-based access
- **Courses**: Learning modules with categories and prerequisites
- **Lessons**: Individual learning units within courses
- **Questions**: MCQ bank with explanations
- **Exams**: Timed assessments with multiple attempts
- **Certificates**: Digital certificates with verification
- **Progress Tracking**: User progress and completion status

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access Control**: Admin, Doctor, and Nurse roles
- **Password Encryption**: BCrypt hashing
- **CORS Configuration**: Secure cross-origin requests
- **Input Validation**: Comprehensive data validation
- **SQL Injection Protection**: JPA/Hibernate protection

## 📚 Core Functionality

### 1. User Management
- User registration and authentication
- Profile management with professional information
- Role-based access control
- User activity tracking and audit logs

### 2. Course Management
- Medical course catalog with categories
- Structured learning modules
- Video lessons and interactive content
- Course prerequisites and learning paths
- Progress tracking per course

### 3. Assessment System
- Multiple-choice questions (MCQs)
- Timed examinations with countdown
- Practice tests and mock exams
- Instant feedback and explanations
- Configurable passing scores (default 80%)
- Retake policies for failed exams

### 4. Certification System
- Automatic certificate generation upon completion
- Digital certificates with unique verification codes
- PDF certificate download
- Certificate validity tracking and expiration dates
- Admin approval workflow

### 5. Administrative Features
- Comprehensive admin dashboard
- User management and bulk operations
- Course content management system
- Question bank management
- Analytics and reporting
- System settings and configuration

## 🎨 User Interface

### Design Principles
- **Medical Theme**: Professional medical color scheme
- **Responsive Design**: Works on all device sizes
- **Accessibility**: WCAG compliant design
- **User-Friendly**: Intuitive navigation and interactions
- **Modern UI**: Clean, contemporary interface

### Key UI Components
- Dashboard with progress indicators
- Course catalog with search and filtering
- Interactive exam interface
- Certificate management
- Admin panel with analytics

## 📊 API Documentation

### Authentication Endpoints
```
POST /api/auth/login          # User login
POST /api/auth/register       # User registration
POST /api/auth/logout         # User logout
```

### Course Endpoints
```
GET  /api/courses             # Get all courses
GET  /api/courses/{id}        # Get course by ID
GET  /api/courses/category/{categoryId}  # Get courses by category
GET  /api/courses/search      # Search courses
```

### Exam Endpoints
```
GET  /api/exams               # Get available exams
POST /api/exams/{id}/start    # Start exam
POST /api/exams/{id}/submit   # Submit exam answers
GET  /api/exams/{id}/results  # Get exam results
```

### Certificate Endpoints
```
GET  /api/certificates                    # Get user certificates
GET  /api/certificates/{id}/download      # Download certificate
GET  /api/certificates/verify/{code}      # Verify certificate
```

## 🧪 Testing

### Backend Testing
```bash
cd backend
mvn test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Production Build

#### Backend
```bash
cd backend
mvn clean package -Pproduction
java -jar target/medical-lms-0.0.1-SNAPSHOT.jar
```

#### Frontend
```bash
cd frontend
npm run build
# Serve the dist/ folder with a web server
```

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up -d
```

## 📈 Performance & Scalability

- **Database Optimization**: Indexed queries and efficient schema design
- **Caching**: Spring Cache for frequently accessed data
- **Lazy Loading**: Optimized data loading strategies
- **CDN Ready**: Static asset optimization
- **Horizontal Scaling**: Stateless architecture support

## 🔧 Configuration

### Environment Variables
```env
# Database
DB_URL=jdbc:postgresql://localhost:5432/medical_lms
DB_USERNAME=medical_user
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your-jwt-secret-key
JWT_EXPIRATION=86400000

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_USERNAME=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

## 📝 Development Guidelines

### Code Standards
- Follow Java coding conventions
- Use meaningful variable and method names
- Write comprehensive unit tests
- Document public APIs
- Follow React best practices

### Git Workflow
- Use feature branches for new development
- Create pull requests for code review
- Follow semantic versioning
- Write descriptive commit messages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📞 Support

For technical support or questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- DMS Hospital for the requirements and feedback
- Spring Boot and React communities
- Open source contributors

---

**Built with ❤️ for DMS Hospital Medical Professionals**

*Empowering medical education through technology*
