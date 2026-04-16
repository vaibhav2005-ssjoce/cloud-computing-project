# Cloud-Based Hotel Management System

This project is a full-stack web application designed to demonstrate various Cloud Computing service models and concepts.

## 🚀 Cloud Computing Concepts Demonstrated

### 1. Security as a Service (SECaaS)
- **Implementation**: JWT (JSON Web Tokens) based authentication.
- **Service**: In a real-world scenario, this could be replaced by **Firebase Authentication** or **AWS Cognito**.
- **Role-Based Access Control (RBAC)**: Admin and Customer roles are used to restrict access to specific cloud resources and endpoints.

### 2. Database as a Service (DBaaS)
- **Implementation**: **MongoDB Atlas**.
- **Usage**: Managed cloud database storing Users, Rooms, and Bookings collections. Atlas handles scaling, backups, and security out-of-the-box.

### 3. Storage as a Service (STaaS)
- **Implementation**: **Cloudinary**.
- **Usage**: Used for storing room images. This demonstrates how cloud storage services (like **AWS S3** or **Google Cloud Storage**) decouple media assets from the application server.

### 4. Platform as a Service (PaaS)
- **Frontend Hosting**: Intended for **Vercel** or **Netlify**.
- **Backend Hosting**: Intended for **Render** or **Railway**.
- **Concept**: Demonstrates how developers use cloud platforms to deploy code without managing the underlying IaaS.

### 5. Infrastructure as a Service (IaaS)
- **Concept**: While we use PaaS for convenience, the application is built using modular Node.js/Express, which can be deployed on IaaS like **AWS EC2** or **DigitalOcean Droplets**.

---

## 🛠️ Tech Stack
- **Frontend**: React.js (Vite), Vanilla CSS (Premium Glassmorphism Design), Lucide Icons.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose).
- **Storage**: Cloudinary API.
- **Auth**: JWT & Bcrypt.

## 📦 Installation & Setup

### Backend Setup
1. `cd backend`
2. `npm install`
3. Create a `.env` file from `.env.example` and fill in your cloud credentials (MongoDB Atlas, Cloudinary, JWT Secret).
4. `npm start` (or `node server.js`)

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## 🎨 Design Aesthetics
- **Premium Glassmorphism**: High-end look with background blurs and subtle gradients.
- **Responsive**: Mobile-first grid layouts.
- **Micro-animations**: Hover effects and smooth transitions for a "WOW" factor.
