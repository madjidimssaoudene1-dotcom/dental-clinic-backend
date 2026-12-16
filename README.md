# 🦷 Dental Clinic Management System — Backend

## 📖 Overview

The **Dental Clinic Management System** is a RESTful API built using the MERN stack. It helps dental clinics manage their daily activities, including patient records, treatments, appointments, prescriptions, dental charts, medical documents, and payments.

The backend provides authentication, role-based authorization, patient self-registration, online appointment booking, dashboard statistics, and file upload functionality.

It serves the React frontend and connects to MongoDB for data storage.

---

## 🚀 Features

### 🔐 Authentication and Patient Registration

- User registration and login.
- Patient self-registration.
- JWT authentication.
- Password hashing using bcryptjs.
- Protected routes.
- Role-based authorization.
- Retrieve authenticated user profile.
- Secure patient account linked to a patient record.

### 👥 User Management (Admin)

- Create users.
- View all users.
- View user details.
- Update user information.
- Change user roles.
- Reset user passwords.
- Delete users.

### 🧑‍⚕️ Patient Management

- Create patients.
- View all patients.
- View patient details.
- Update patient information.
- Delete patients.
- Search patients.
- View complete patient records.
- Link patient records to patient accounts.

### 🦷 Treatment Management

- Create treatments.
- Update treatments.
- Delete treatments.
- View treatment history.
- Track treatment status and cost.
- Access treatments through patient records.

### 📅 Appointment Management

- Schedule appointments.
- Update appointments.
- Delete appointments.
- Filter appointments by date and status.
- View today's appointments.
- Patient online appointment booking.
- Automatically associate bookings with the authenticated patient.
- New patient bookings receive a pending status.
- Staff can review and approve pending appointments.
- Patients can view their own appointment history.

### 🦷 Dental Chart

- 32-tooth dental chart.
- Update tooth conditions.
- Add treatment notes.
- View complete dental charts.
- Access dental charts through patient records.

### 💊 Prescription Management

- Create prescriptions.
- View patient prescriptions.
- Store medication and dosage information.

### 📁 Medical Document Management

- Upload X-rays and PDF documents.
- View patient documents.
- Delete uploaded files.
- Store document information in MongoDB.
- Support for JPG, PNG, and PDF files.
- File size limit of 5 MB.

### 💰 Payment Management

- Record patient payments.
- Support partial and installment payments.
- Track payment history.
- Calculate total amounts paid.
- Associate payments with patients and treatments.

### 📊 Dashboard

- Total patients.
- Total treatments.
- Total appointments.
- Scheduled appointments.
- Completed treatments.
- Revenue statistics.
- Revenue reports.

### 🛡 Security

- JWT authentication.
- Role-based authorization.
- Supported roles: Admin, Dentist, Assistant, and Patient.
- Password hashing.
- Protected API routes.
- Input validation.
- Centralized error handling.
- Patient-specific access to personal appointments.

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

Configure your environment variables:

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/dental_clinic

JWT_SECRET=your_secret_key

JWT_EXPIRES_IN=7d

NODE_ENV=development
```

For MongoDB Atlas, replace the local MongoDB URI with your Atlas connection URI.

**Important:** Never commit your real `.env` file, database password, or JWT secret to GitHub.

### 5. Start the development server

```bash
npm run dev
```

The backend will normally run at:

```text
http://localhost:5000
```

---

## 📡 API Endpoints

All API routes use the `/api` prefix.

### Authentication

```http
POST   /api/auth/register
POST   /api/auth/register/patient
POST   /api/auth/login
GET    /api/auth/profile
```

### Users

```http
GET    /api/users
POST   /api/users
GET    /api/users/:id
PUT    /api/users/:id
PUT    /api/users/:id/role
PUT    /api/users/:id/password
DELETE /api/users/:id
```

### Patients

```http
GET    /api/patients
POST   /api/patients
GET    /api/patients/:id
GET    /api/patients/:id/full-record
PUT    /api/patients/:id
DELETE /api/patients/:id
```

### Treatments

```http
GET    /api/treatments
POST   /api/treatments
GET    /api/treatments/:id
GET    /api/treatments/patient/:patientId
PUT    /api/treatments/:id
DELETE /api/treatments/:id
```

### Appointments

**Staff appointment management:**

```http
GET    /api/appointments
POST   /api/appointments
GET    /api/appointments/:id
PUT    /api/appointments/:id
DELETE /api/appointments/:id
```

**Patient appointment booking:**

```http
POST   /api/appointments/patient-booking
GET    /api/appointments/my-appointments
```

Patient booking routes require patient authentication. Staff appointment management routes require staff authorization.

### Dental Chart

```http
GET    /api/dental-chart/patient/:patientId
PUT    /api/dental-chart/patient/:patientId/tooth/:toothNumber
```

### Prescriptions

```http
POST   /api/prescriptions
GET    /api/prescriptions/patient/:patientId
```

### Medical Documents

```http
POST   /api/uploads/patient/:patientId
GET    /api/uploads/patient/:patientId
DELETE /api/uploads/:id
```

### Dashboard

```http
GET    /api/dashboard/stats
GET    /api/dashboard/today-appointments
GET    /api/dashboard/revenue
```

---

## 🧪 Testing

The API was tested using **Postman**.

Testing covered:

- User authentication and login.
- Patient self-registration.
- Patient account and record linking.
- User management.
- Patient CRUD operations.
- Treatment management.
- Appointment management.
- Patient online appointment booking.
- Pending appointment approval by staff.
- Dental chart operations.
- Prescription management.
- Medical document uploads.
- Payment management.
- Dashboard endpoints.
- Authorization and role permissions.

---

## ☁️ Deployment

The backend is deployed using **Render**.

- Backend hosting: Render
- Database: MongoDB Atlas
- Frontend hosting: Vercel
- Version control: GitHub

Production backend:

https://dental-clinic-backend-f7uu.onrender.com

---

## 🔮 Future Improvements

- Email appointment reminders.
- SMS notifications.
- PDF prescription generation.
- Cloud storage integration.
- Audit logs.
- Additional reporting and analytics.

---

## 👨‍💻 Author

**Madjid Imssaoudene**

Full Stack Web Development Student

---

## 📄 License

This project was developed for educational purposes as a Full Stack Web Development final project.
