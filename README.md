🏡 Gazelle Global Properties

A modern real estate property management platform built with Next.js, React, TypeScript, Express.js, and MongoDB.

Gazelle Global Properties provides a centralized platform for managing property listings, users, enquiries, property images, and administrative operations.

🚀 Tech Stack
Frontend
Next.js 16
React 19
TypeScript
Tailwind CSS 4
Axios
React Hook Form
Zod
React Leaflet
Leaflet
Lucide React
Sonner
Backend
Node.js
Express.js 5
TypeScript
MongoDB
Mongoose
JWT Authentication
Bcrypt.js
Cookie Parser
Multer
Cloudinary
Nodemailer
Zod
Helmet
Express Rate Limit
👥 Demo Login Credentials

Use the following demo accounts to explore the application's different user roles.

Role	Email	Password
Admin	admin@gazelleglobalproperties.com	admin@gazelleglobalproperties.com
Staff	john@gazelleglobalproperties.com	StrongPassword123!
Real Estate Agent	sarah@gazelleglobalproperties.com	StrongPassword123!

Note: These are demonstration credentials. Access to features and permissions depends on the assigned user role.

Do not use these credentials for production accounts. Change or disable publicly accessible demo accounts before production use.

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
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
│
└── README.md

⚙️ Getting Started
Prerequisites

Make sure you have installed:

Node.js
npm
Git
MongoDB Atlas account or MongoDB instance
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


For production, configure the deployed backend URL:

env
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api

5. Start Frontend Development Server
bash
npm run dev


Frontend runs at:

http://localhost:3000

Frontend Scripts
Command	Description
npm run dev	Start development server
npm run build	Build production application
npm run start	Start production server
npm run lint	Run ESLint
🖥️ Backend Setup
6. Navigate to Server

Open another terminal:

bash
cd server

7. Install Dependencies
bash
npm install

8. Configure Environment Variables

Create a .env file inside the server directory.

Configure the following variables according to your backend configuration:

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


Important: These are example variable names. Ensure they match the actual environment variable names used in your backend source code.

Never commit .env files or production credentials to GitHub.

9. Start Backend Development Server
bash
npm run dev


Backend runs at:

http://localhost:5000

Backend Scripts
Command	Description
npm run dev	Start development server with watch mode
npm run build	Compile TypeScript
npm start	Start production server
npm run typecheck	Check TypeScript errors
npm run admin:setup	Create administrator account
🌐 Deployment

The project uses separate hosting platforms for frontend and backend deployment.

Frontend Deployment – Vercel
Visit https://vercel.com/
Import the GitHub repository.
Set the Root Directory to client.
Select Next.js as the framework.
Configure the environment variable:
env
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api

Deploy the application.
Backend Deployment – Render
Visit https://render.com/
Create a new Web Service.
Connect the GitHub repository.
Set the Root Directory to server.

Configure the following commands:

Build Command:

bash
npm install --include=dev && npm run build


Start Command:

bash
npm start

Add all required backend environment variables in Render.
Deploy the service.
Production Architecture
text
                 USERS
                   |
                   v
          VERCEL - FRONTEND
             Next.js / React
                   |
                   | API Requests
                   v
          RENDER - BACKEND
           Express / Node.js
                   |
             +-----+------+
             |            |
             v            v
        MongoDB Atlas  Cloudinary
         Database     Image Storage

🔐 Security Features
JWT-based authentication.
Password hashing using Bcrypt.js.
HTTP security headers using Helmet.
API rate limiting.
CORS configuration.
Secure HTTP-only cookies.
Environment-based configuration.
Input validation using Zod.
📝 Important Notes
Keep frontend and backend environment variables separate.
Use .env.local for frontend local development.
Use .env for backend local development.
Configure production environment variables through Vercel and Render dashboards.
Update CORS allowed origins when changing the frontend domain.
Never expose backend secrets through NEXT_PUBLIC_ variables.
Ensure MongoDB Atlas allows connections from your deployed backend.
Disable or rotate demo accounts before using the platform with real customer data.
👨‍💻 Author

Manoj

GitHub: https://github.com/manojLovesCoding

📄 License

This project is licensed under the ISC License.
