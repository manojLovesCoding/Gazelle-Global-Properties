🏡 Gazelle Global Properties

A Modern Real Estate Property Management Platform

Gazelle Global Properties is a full-stack web application designed to simplify property management operations. It provides a centralized platform for managing property listings, users, enquiries, and administrative activities.

✨ Features
🏠 Property listing and management
👥 User and role-based access management
📩 Property enquiry management
🖼️ Property image uploads with Cloudinary
📍 Interactive property maps
🔐 Secure authentication and authorization
📊 Centralized administrative dashboard
📧 Email integration
🛠️ Tech Stack
Frontend	Backend	Database & Services
Next.js 16	Node.js	MongoDB Atlas
React 19	Express.js 5	Cloudinary
TypeScript	TypeScript	Nodemailer
Tailwind CSS 4	Mongoose	
Axios	JWT	
React Leaflet	Zod	
👥 Demo Accounts
Role	Email	Password
Admin	admin@gazelleglobalproperties.com	admin@gazelleglobalproperties.com
Staff	john@gazelleglobalproperties.com	StrongPassword123!
Agent	sarah@gazelleglobalproperties.com	StrongPassword123!

Demo credentials only. Disable or change these accounts before production deployment.

📂 Project Structure
text
Gazelle-Global-Properties/
├── client/                 # Next.js frontend
│   ├── public/
│   └── src/
│
├── server/                 # Express.js backend
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── scripts/
│       ├── services/
│       ├── utils/
│       ├── app.ts
│       └── server.ts
│
└── README.md

🚀 Getting Started

Prerequisites: Node.js, npm, Git, MongoDB, and Cloudinary.

1. Clone the repository
bash
git clone https://github.com/manojLovesCoding/Gazelle-Global-Properties.git
cd Gazelle-Global-Properties

2. Backend Setup
bash
cd server
npm install


Create a .env file:

env
NODE_ENV=development
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:3000

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

EMAIL_USER=your_email
EMAIL_PASS=your_email_password


Start the backend:

bash
npm run dev

3. Frontend Setup

Open another terminal:

bash
cd client
npm install


Create a .env.local file:

env
NEXT_PUBLIC_API_URL=http://localhost:5000/api


Start the frontend:

bash
npm run dev


Application URLs

Service	URL
Frontend	http://localhost:3000
Backend	http://localhost:5000
🔒 Security
JWT authentication
Bcrypt password hashing
Role-based authorization
HTTP-only cookies
Helmet security headers
API rate limiting
Zod input validation
CORS configuration
🌐 Deployment
Service	Platform
Frontend	Vercel
Backend	Render
Database	MongoDB Atlas
Image Storage	Cloudinary

Configure production environment variables and update CORS settings before deployment.

👨‍💻 Author

Manoj

GitHub Profile · Project Repository

📄 License

This project is licensed under the ISC License.

⭐ If you find this project useful, consider giving it a star!

Built with ❤️ by Manoj.