🏡 Gazelle Global Properties

<h3 align="center">A Modern Real Estate Property Management Platform</h3>

<p align="center">
A full-stack web application designed to simplify property management operations, including property listings, user management, enquiries, and administrative activities.
</p>

<p align="center">
<img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js" />
<img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React" />
<img src="https://img.shields.io/badge/TypeScript-5-blue?logo=typescript" alt="TypeScript" />
<img src="https://img.shields.io/badge/Node.js-Backend-green?logo=node.js" alt="Node.js" />
<img src="https://img.shields.io/badge/Express.js-5-black?logo=express" alt="Express" />
<img src="https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb" alt="MongoDB" />
</p>

<h2 align="center">✨ Features</h2>

<table>
<tr>
<td width="50%">🏠 Property Listing & Management</td>
<td width="50%">👥 User & Role-Based Access</td>
</tr>
<tr>
<td>📩 Property Enquiry Management</td>
<td>🖼️ Cloudinary Image Uploads</td>
</tr>
<tr>
<td>📍 Interactive Property Maps</td>
<td>🔐 Secure Authentication</td>
</tr>
<tr>
<td>📊 Administrative Dashboard</td>
<td>📧 Email Integration</td>
</tr>
</table>

<h2 align="center">🛠️ Tech Stack</h2>

<h3>Frontend</h3>

<table>
<tr>
<th>Technology</th>
<th>Purpose</th>
</tr>
<tr><td>Next.js 16</td><td>React Framework</td></tr>
<tr><td>React 19</td><td>User Interface</td></tr>
<tr><td>TypeScript</td><td>Type Safety</td></tr>
<tr><td>Tailwind CSS 4</td><td>Styling</td></tr>
<tr><td>Axios</td><td>API Requests</td></tr>
<tr><td>React Hook Form</td><td>Form Management</td></tr>
<tr><td>Zod</td><td>Schema Validation</td></tr>
<tr><td>React Leaflet</td><td>Interactive Maps</td></tr>
<tr><td>Lucide React</td><td>Icons</td></tr>
<tr><td>Sonner</td><td>Notifications</td></tr>
</table>

<h3>Backend</h3>

<table>
<tr>
<th>Technology</th>
<th>Purpose</th>
</tr>
<tr><td>Node.js</td><td>JavaScript Runtime</td></tr>
<tr><td>Express.js 5</td><td>Backend Framework</td></tr>
<tr><td>TypeScript</td><td>Type Safety</td></tr>
<tr><td>MongoDB Atlas</td><td>Database</td></tr>
<tr><td>Mongoose</td><td>Database Modeling</td></tr>
<tr><td>JWT</td><td>Authentication</td></tr>
<tr><td>Bcrypt.js</td><td>Password Hashing</td></tr>
<tr><td>Cloudinary</td><td>Image Storage</td></tr>
<tr><td>Multer</td><td>File Uploads</td></tr>
<tr><td>Nodemailer</td><td>Email Integration</td></tr>
<tr><td>Helmet</td><td>Security Headers</td></tr>
<tr><td>Express Rate Limit</td><td>API Rate Limiting</td></tr>
<tr><td>Zod</td><td>Data Validation</td></tr>
</table>

<h2 align="center">🔑 Demo Login Credentials</h2>

<p align="center">
Explore the application using the following demonstration accounts.
</p>

<table>
<thead>
<tr>
<th>Role</th>
<th>Email</th>
<th>Password</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Admin</strong></td>
<td><code>admin@gazelleglobalproperties.com</code></td>
<td><code>admin@gazelleglobalproperties.com</code></td>
</tr>
<tr>
<td><strong>Staff</strong></td>
<td><code>john@gazelleglobalproperties.com</code></td>
<td><code>StrongPassword123!</code></td>
</tr>
<tr>
<td><strong>Real Estate Agent</strong></td>
<td><code>sarah@gazelleglobalproperties.com</code></td>
<td><code>StrongPassword123!</code></td>
</tr>
</tbody>
</table>

<p>
<strong>⚠️ Note:</strong> These credentials are for demonstration purposes only. Change or disable publicly accessible demo accounts before production use.
</p>

<h2 align="center">📂 Project Structure</h2>

<pre>
Gazelle-Global-Properties/
│
├── client/
│ ├── public/
│ ├── src/
│ ├── package.json
│ ├── tsconfig.json
│ └── .env.local
│
├── server/
│ ├── src/
│ │ ├── config/
│ │ ├── controllers/
│ │ ├── middleware/
│ │ ├── models/
│ │ ├── routes/
│ │ ├── scripts/
│ │ ├── services/
│ │ ├── utils/
│ │ ├── app.ts
│ │ └── server.ts
│ │
│ ├── package.json
│ └── tsconfig.json
│
└── README.md
</pre>

<h2 align="center">🚀 Getting Started</h2>

<h3>Prerequisites</h3>

<ul>
<li>Node.js</li>
<li>npm</li>
<li>Git</li>
<li>MongoDB Atlas Account</li>
<li>Cloudinary Account</li>
</ul>

<h3>1. Clone the Repository</h3>

<pre><code>git clone https://github.com/manojLovesCoding/Gazelle-Global-Properties.git

cd Gazelle-Global-Properties</code></pre>

<h2 align="center">💻 Frontend Setup</h2>

<h3>2. Navigate to Client</h3>

<pre><code>cd client</code></pre>

<h3>3. Install Dependencies</h3>

<pre><code>npm install</code></pre>

<h3>4. Configure Environment Variables</h3>

<p>Create a <code>.env.local</code> file inside the <code>client</code> directory.</p>

<pre><code>NEXT_PUBLIC_API_URL=http://localhost:5000/api</code></pre>

<p>For production:</p>

<pre><code>NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api</code></pre>

<h3>5. Start Frontend</h3>

<pre><code>npm run dev</code></pre>

<p><strong>Frontend URL:</strong> http://localhost:3000</p>

<h3>Frontend Scripts</h3>

<table>
<tr><th>Command</th><th>Description</th></tr>
<tr><td><code>npm run dev</code></td><td>Start development server</td></tr>
<tr><td><code>npm run build</code></td><td>Build production application</td></tr>
<tr><td><code>npm run start</code></td><td>Start production server</td></tr>
<tr><td><code>npm run lint</code></td><td>Run ESLint</td></tr>
</table>

<h2 align="center">🖥️ Backend Setup</h2>

<h3>6. Navigate to Server</h3>

<pre><code>cd server</code></pre>

<h3>7. Install Dependencies</h3>

<pre><code>npm install</code></pre>

<h3>8. Configure Environment Variables</h3>

<p>Create a <code>.env</code> file inside the <code>server</code> directory.</p>

<pre><code>NODE_ENV=development
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLIENT_URL=http://localhost:3000

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

EMAIL_USER=your_email_address
EMAIL_PASS=your_email_password</code></pre>

<p><strong>Note:</strong> These are example environment variable names. Use the exact names referenced in your backend source code. Never commit environment files or production credentials to GitHub.</p>

<h3>9. Start Backend</h3>

<pre><code>npm run dev</code></pre>

<p><strong>Backend URL:</strong> http://localhost:5000</p>

<h3>Backend Scripts</h3>

<table>
<tr><th>Command</th><th>Description</th></tr>
<tr><td><code>npm run dev</code></td><td>Start development server</td></tr>
<tr><td><code>npm run build</code></td><td>Compile TypeScript</td></tr>
<tr><td><code>npm start</code></td><td>Start production server</td></tr>
<tr><td><code>npm run typecheck</code></td><td>Check TypeScript errors</td></tr>
<tr><td><code>npm run admin:setup</code></td><td>Create administrator account</td></tr>
</table>

<h2 align="center">🌐 Deployment</h2>

<h3>Frontend Deployment – Vercel</h3>

<ol>
<li>Visit <a href="https://vercel.com/">Vercel</a>.</li>
<li>Import your GitHub repository.</li>
<li>Set the Root Directory to <code>client</code>.</li>
<li>Select Next.js as the framework.</li>
<li>Add the environment variable:</li>
</ol>

<pre><code>NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api</code></pre>

<ol start="6">
<li>Click <strong>Deploy</strong>.</li>
</ol>

<h3>Backend Deployment – Render</h3>

<ol>
<li>Visit <a href="https://render.com/">Render</a>.</li>
<li>Create a new Web Service.</li>
<li>Connect your GitHub repository.</li>
<li>Set the Root Directory to <code>server</code>.</li>
<li>Configure the following commands:</li>
</ol>

<p><strong>Build Command:</strong></p>

<pre><code>npm install --include=dev &amp;&amp; npm run build</code></pre>

<p><strong>Start Command:</strong></p>

<pre><code>npm start</code></pre>

<ol start="6">
<li>Add the required backend environment variables.</li>
<li>Click <strong>Deploy</strong>.</li>
</ol>

<h2 align="center">🏗️ Production Architecture</h2>

<pre>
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
| |
v v
MongoDB Atlas Cloudinary
Database Image Storage
</pre>

<h2 align="center">🔐 Security Features</h2>

<ul>
<li>JWT-based authentication</li>
<li>Password hashing using Bcrypt.js</li>
<li>HTTP security headers using Helmet</li>
<li>API rate limiting</li>
<li>CORS configuration</li>
<li>Secure HTTP-only cookies</li>
<li>Environment-based configuration</li>
<li>Input validation using Zod</li>
</ul>

<h2 align="center">📝 Important Notes</h2>

<ul>
<li>Keep frontend and backend environment variables separate.</li>
<li>Use <code>.env.local</code> for frontend local development.</li>
<li>Use <code>.env</code> for backend local development.</li>
<li>Configure production environment variables through Vercel and Render.</li>
<li>Update CORS allowed origins when changing the frontend domain.</li>
<li>Never expose backend secrets through <code>NEXT_PUBLIC_</code> variables.</li>
<li>Ensure MongoDB Atlas allows connections from your deployed backend.</li>
<li>Disable or rotate public demo accounts before production use.</li>
</ul>

<h2 align="center">👨‍💻 Author</h2>

<p align="center">
<strong>Manoj</strong>
<br />
<a href="https://github.com/manojLovesCoding">GitHub Profile</a>
<br />
<a href="https://github.com/manojLovesCoding/Gazelle-Global-Properties">Project Repository</a>
</p>

<h2 align="center">📄 License</h2>

<p align="center">
This project is licensed under the ISC License.
</p>

<p align="center">
<strong>Made with ❤️ by Manoj</strong>
</p>
