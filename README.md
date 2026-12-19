🏡 Gazelle Global Properties

A Modern Real Estate Property Management Platform

Gazelle Global Properties is a full-stack real estate property management platform designed to simplify and centralize property management operations. Built with modern web technologies, it provides an intuitive interface for managing property listings, users, enquiries, property images, and administrative operations.

The application features role-based access control, secure authentication, cloud-based image storage, and a scalable backend architecture.

🚀 Tech Stack
Frontend
Next.js 16 – React framework
React 19 – UI development
TypeScript – Type safety
Tailwind CSS 4 – Styling
Axios – HTTP requests
React Hook Form – Form management
Zod – Schema validation
React Leaflet – Interactive maps
Leaflet – Map integration
Lucide React – Icons
Sonner – Toast notifications
Backend
Node.js – JavaScript runtime
Express.js 5 – Backend framework
TypeScript – Type safety
MongoDB – NoSQL database
Mongoose – MongoDB object modeling
JWT Authentication – Secure authentication
Bcrypt.js – Password hashing
Cookie Parser – Cookie management
Multer – File upload handling
Cloudinary – Cloud image storage
Nodemailer – Email services
Zod – Request validation
Helmet – HTTP security headers
Express Rate Limit – API rate limiting
✨ Key Features
🏠 Property Management – Create, update, view, and manage property listings.
👥 User Management – Centralized management of platform users.
🔐 Secure Authentication – JWT-based authentication and password hashing.
🛡️ Role-Based Access Control – Different permissions for administrators, staff, and real estate agents.
📩 Enquiry Management – Manage and track property enquiries.
🖼️ Image Management – Upload and manage property images using Cloudinary.
📍 Map Integration – Display property locations using React Leaflet.
📧 Email Integration – Email functionality powered by Nodemailer.
✅ Input Validation – Request and form validation using Zod.
🔔 Notifications – User-friendly toast notifications using Sonner.
⚡ API Protection – Helmet security headers and rate limiting.
👥 Demo Login Credentials

Use the following demonstration accounts to explore different user roles.

Role	Email	Password
Admin	admin@gazelleglobalproperties.com	admin@gazelleglobalproperties.com
Staff	john@gazelleglobalproperties.com	StrongPassword123!
Real Estate Agent	sarah@gazelleglobalproperties.com	StrongPassword123!
Note: These credentials are intended for demonstration purposes only. Available features and permissions depend on the assigned user role.

Do not use these credentials in production. Disable or change publicly accessible demo accounts before deploying the application for real-world use.

📁 Project Structure
text
Gazelle-Global-Properties/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.local
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── scripts/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
│
└── README.md

⚙️ Getting Started

Follow these instructions to set up the project locally.

Prerequisites

Make sure you have installed:

Node.js
npm
Git
MongoDB Atlas account or a local MongoDB instance
Cloudinary account
1. Clone the Repository
bash
git clone https://github.com/manojLovesCoding/Gazelle-Global-Properties.git

cd Gazelle-Global-Properties

💻 Frontend Setup
2. Navigate to Client
bash
cd client

3. Install Dependencies
bash
npm install

4. Configure Environment Variables

Create a .env.local file inside the client directory.

env
NEXT_PUBLIC_API_URL=http://localhost:5000/api


For production, configure your deployed backend URL:

env
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api

5. Start the Frontend Development Server
bash
npm run dev


The frontend will be available at:

http://localhost:3000

Frontend Scripts
Command	Description
npm run dev	Start development server
npm run build	Build production application
npm run start	Start production server
npm run lint	Run ESLint
🖥️ Backend Setup
6. Navigate to Server

Open a new terminal from the project root:

bash
cd server

7. Install Dependencies
bash
npm install

8. Configure Environment Variables

Create a .env file inside the server directory.

Add the following environment variables:

env
NODE_ENV=development
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLIENT_URL=http://localhost:3000

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

EMAIL_USER=your_email_address
EMAIL_PASS=your_email_password

Important: These are example environment variable names. Verify that they match the actual variables referenced in your backend source code.

Security Reminder:

Never commit .env or .env.local files to GitHub.
Never expose backend secrets through NEXT_PUBLIC_ environment variables.
Use strong, unique JWT secrets.
Store production credentials securely in your hosting provider's environment settings.
9. Start the Backend Development Server
bash
npm run dev


The backend will be available at:

http://localhost:5000

Backend Scripts
Command	Description
npm run dev	Start development server with watch mode
npm run build	Compile TypeScript
npm start	Start production server
npm run typecheck	Check TypeScript errors
npm run admin:setup	Create administrator account
🌐 Deployment

The application uses separate hosting platforms for frontend and backend deployment.

Frontend Deployment – Vercel

Deploy the Next.js application using Vercel.

Visit Vercel and sign in.
Import your GitHub repository.
Set the Root Directory to client.
Select Next.js as the framework.
Configure the following environment variable:
env
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api

Deploy the application.
Backend Deployment – Render

Deploy the Express.js backend using Render.

Visit Render and create a new Web Service.
Connect your GitHub repository.
Set the Root Directory to server.

Build Command:

bash
npm install --include=dev && npm run build


Start Command:

bash
npm start

Configure all required backend environment variables in the Render dashboard.
Ensure MongoDB Atlas allows connections from your deployed backend.
Update CLIENT_URL with your deployed frontend domain.
Deploy the backend service.
🏗️ Production Architecture

The application follows a distributed full-stack architecture.

text
                   USERS
                     |
                     v
             VERCEL - FRONTEND
                Next.js / React
                     |
                     | API Requests
                     |
                     v
              RENDER - BACKEND
               Express / Node.js
                     |
              +------+------+
              |             |
              v             v
         MongoDB Atlas   Cloudinary
           Database    Image Storage

Architecture Overview
Component	Platform	Responsibility
Frontend	Vercel	User interface and client-side interactions
Backend	Render	API endpoints and business logic
Database	MongoDB Atlas	Data storage and management
Image Storage	Cloudinary	Property image storage and delivery
🔐 Security Features

Security is an important part of Gazelle Global Properties.

The platform incorporates:

JWT Authentication – Token-based authentication.
Password Hashing – Secure password hashing using Bcrypt.js.
Role-Based Authorization – Restricts access based on user roles.
Helmet – Configures HTTP security headers.
Rate Limiting – Helps protect API endpoints against excessive requests.
CORS Configuration – Controls cross-origin access.
HTTP-Only Cookies – Supports secure cookie-based authentication.
Zod Validation – Validates incoming data.
Environment Variables – Keeps sensitive configuration outside application source code.
📝 Important Notes
Keep frontend and backend environment variables separate.
Use .env.local for frontend local development.
Use .env for backend local development.
Configure production environment variables through Vercel and Render dashboards.
Update CORS allowed origins whenever the frontend domain changes.
Never expose backend secrets through NEXT_PUBLIC_ variables.
Ensure MongoDB Atlas permits connections from your deployed backend.
Configure Cloudinary credentials correctly for image uploads.
Verify email configuration before using email-related features.
Disable or rotate publicly accessible demo accounts before using the platform with real customer data.
👨‍💻 Author

Manoj

GitHub: @manojLovesCoding
Project Repository: Gazelle Global Properties
📄 License

This project is licensed under the ISC License.

See the repository for additional license information.

⭐ If you find this project useful, consider giving it a star on GitHub!

Built with ❤️ by Manoj.
