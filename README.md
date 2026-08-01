# 🦷 Dental Clinic Management System - Backend

## 📖 Overview

The **Dental Clinic Management System** is a secure RESTful API built with the **MERN** stack. It helps dental clinics manage patients, treatments, appointments, prescriptions, dental charts, and medical documents such as X-rays. The system also includes authentication, role-based authorization, dashboard statistics, and file upload functionality.

---

## 🚀 Features

### 🔐 Authentication
- User registration
- User login
- JWT authentication
- Password hashing with bcrypt
- Protected routes

### 👥 User Management (Admin)
- Create users
- View all users
- View user details
- Update user information
- Change user roles
- Reset user passwords
- Delete users

### 🧑‍⚕️ Patient Management
- Create patients
- View all patients
- View patient details
- Update patient information
- Delete patients
- Search patients
- View complete patient records

### 🦷 Treatment Management
- Create treatments
- Update treatments
- Delete treatments
- View treatment history
- Track treatment status and cost

### 📅 Appointment Management
- Schedule appointments
- Update appointments
- Delete appointments
- Filter by date
- Filter by status
- View today's appointments

### 🦷 Dental Chart
- 32-tooth dental chart
- Update tooth condition
- Add treatment notes
- View complete dental chart

### 💊 Prescription Management
- Create prescriptions
- View patient prescriptions
- Store medications and dosage information

### 📁 Medical Documents
- Upload X-rays and PDF documents
- View patient documents
- Delete uploaded files
- Store document information in MongoDB

### 📊 Dashboard
- Total patients
- Total treatments
- Total appointments
- Scheduled appointments
- Completed treatments
- Revenue statistics
- Monthly revenue report

### 🛡 Security
- JWT Authentication
- Role-Based Authorization (Admin, Dentist, Assistant)
- Password Encryption
- Global Error Handling
- Input Validation

---

## 🛠 Technologies Used

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JSON Web Token (JWT)
- bcryptjs

### File Upload
- Multer

### Other Packages
- dotenv
- cors
- nodemon

---

## 📁 Project Structure

```text
dental-clinic-backend/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── uploads/
├── utils/
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/madjidimssaoudene1-dotcom/dental-clinic-backend.git
```

### 2. Navigate to the project

```bash
cd dental-clinic-backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create a `.env` file

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/dental_clinic

JWT_SECRET=your_secret_key

JWT_EXPIRES_IN=7d

NODE_ENV=development
```

### 5. Start the server

```bash
npm run dev
```

---

## 📡 API Endpoints

### Authentication

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/profile
```

### Users

```
GET    /api/users
POST   /api/users
GET    /api/users/:id
PUT    /api/users/:id
PUT    /api/users/:id/role
PUT    /api/users/:id/password
DELETE /api/users/:id
```

### Patients

```
GET    /api/patients
POST   /api/patients
GET    /api/patients/:id
GET    /api/patients/:id/full-record
PUT    /api/patients/:id
DELETE /api/patients/:id
```

### Treatments

```
GET    /api/treatments
POST   /api/treatments
GET    /api/treatments/:id
GET    /api/treatments/patient/:patientId
PUT    /api/treatments/:id
DELETE /api/treatments/:id
```

### Appointments

```
GET    /api/appointments
POST   /api/appointments
GET    /api/appointments/:id
PUT    /api/appointments/:id
DELETE /api/appointments/:id
```

### Dental Chart

```
GET    /api/dental-chart/patient/:patientId
PUT    /api/dental-chart/patient/:patientId/tooth/:toothNumber
```

### Prescriptions

```
POST   /api/prescriptions
GET    /api/prescriptions/patient/:patientId
```

### Medical Documents

```
POST   /api/uploads/patient/:patientId
GET    /api/uploads/patient/:patientId
DELETE /api/uploads/:id
```

### Dashboard

```
GET    /api/dashboard/stats
GET    /api/dashboard/today-appointments
GET    /api/dashboard/revenue
```

### Health Check

```
GET /api/health
```

---

## 🧪 Testing

The API was fully tested using **Postman**, including:

- Authentication
- User Management
- Patient CRUD
- Treatment CRUD
- Appointment CRUD
- Dental Chart
- Prescriptions
- Medical Document Uploads
- Dashboard Endpoints
- Authorization & Role Permissions

---

## 🔮 Future Improvements

- Email appointment reminders
- SMS notifications
- PDF prescription generation
- Cloud storage integration
- Audit logs
- Patient portal
- Online appointment booking

---

## 👨‍💻 Author

**Madjid Imssaoudene**

Full Stack Web Development Student

---

## 📄 License

This project was developed for educational purposes as a Full Stack Web Development final project.