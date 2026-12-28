<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Documentation for the Gazelle Global Properties real estate management platform.">
  <title>Gazelle Global Properties | README</title>
  <style>
    :root {
      --ink: #172033;
      --muted: #5d687b;
      --line: #e2e7ef;
      --surface: #f5f7fb;
      --brand: #2457d6;
      --brand-soft: #eaf0ff;
      --success: #147d55;
      --warning-bg: #fff8e8;
      --warning-line: #e7b64b;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      background: var(--surface);
      color: var(--ink);
      font: 16px/1.65 Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
    }
    .container { width: min(1080px, calc(100% - 36px)); margin: 42px auto; }
    header {
      padding: 48px;
      border-radius: 22px;
      color: #fff;
      background: linear-gradient(135deg, #172b59, #2457d6);
      box-shadow: 0 14px 36px rgba(25, 53, 112, .16);
    }
    .eyebrow {
      color: #cbd8ff; font-size: .78rem; font-weight: 750;
      letter-spacing: .13em; text-transform: uppercase;
    }
    h1 { margin: 10px 0 12px; font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1.12; }
    header p { max-width: 760px; margin: 0; color: #e4eaff; font-size: 1.05rem; }
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 24px; }
    .stat { padding: 17px; border: 1px solid rgba(255,255,255,.25); border-radius: 13px; background: rgba(255,255,255,.1); }
    .stat strong { display: block; font-size: 1.8rem; line-height: 1.2; }
    .stat span { color: #dce5ff; font-size: .9rem; }
    nav { display: flex; flex-wrap: wrap; gap: 10px; margin: 22px 0; }
    nav a {
      padding: 8px 13px; border: 1px solid var(--line); border-radius: 999px;
      background: #fff; color: var(--brand); text-decoration: none; font-size: .9rem; font-weight: 650;
    }
    nav a:hover { background: var(--brand-soft); }
    section, .panel {
      margin: 18px 0; padding: 28px; border: 1px solid var(--line);
      border-radius: 16px; background: #fff;
    }
    h2 { margin: 0 0 16px; font-size: 1.55rem; }
    h3 { margin: 22px 0 8px; font-size: 1.08rem; }
    p { margin: 8px 0 12px; }
    .muted { color: var(--muted); }
    .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .tech-card { padding: 18px; border: 1px solid var(--line); border-radius: 13px; background: #fff; min-width: 0; }
    .tech-card h3 { margin: 0 0 8px; }
    .tag {
      display: inline-block; margin: 4px 5px 4px 0; padding: 5px 9px;
      border-radius: 7px; background: var(--brand-soft); color: #2349a6; font-size: .84rem;
    }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; }
    th, td { padding: 12px 13px; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; }
    th { background: #f2f5fa; color: #354158; font-size: .88rem; }
    td:first-child { width: 54px; color: var(--muted); }
    td:nth-child(2) { width: 170px; font-weight: 700; }
    .note {
      padding: 14px 16px; border-left: 4px solid var(--brand);
      border-radius: 8px; background: #f2f6ff; color: #33415f;
    }
    .warning { background: var(--warning-bg); border-left-color: var(--warning-line); }
    code {
      padding: 2px 6px; border-radius: 5px; background: #f0f2f6;
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace; font-size: .9em;
      overflow-wrap: anywhere;
    }
    .live-link {
      display: inline-block; margin-top: 4px; padding: 11px 17px; border-radius: 9px;
      background: var(--brand); color: white; font-weight: 700; text-decoration: none;
    }
    .live-link:hover { background: #1946b8; }
    .credential {
      padding: 17px; border: 1px solid var(--line); border-radius: 12px; background: #fbfcff;
    }
    .credential h3 { margin: 0 0 9px; }
    .credential p { margin: 5px 0; overflow-wrap: anywhere; }
    .role { color: var(--success); font-weight: 750; font-size: .8rem; text-transform: uppercase; letter-spacing: .06em; }
    footer { padding: 24px 8px 8px; color: var(--muted); text-align: center; font-size: .88rem; }
    @media (max-width: 700px) {
      .container { width: min(100% - 22px, 1080px); margin: 18px auto; }
      header { padding: 30px 23px; }
      section, .panel { padding: 20px; }
      .grid, .stats { grid-template-columns: 1fr; }
      table { display: block; overflow-x: auto; }
      td:nth-child(2) { min-width: 140px; }
    }
  </style>
</head>
<body>
  <main class="container">
    <header>
      <div class="eyebrow">Project Documentation</div>
      <h1>Gazelle Global Properties</h1>
      <p>
        A role-based real estate management platform for managing property listings,
        customer enquiries and team workflows through dedicated Admin, Staff and Real Estate Agent workspaces.
      </p>
      <div class="stats">
        <div class="stat"><strong>3</strong><span>Role-based workspaces</span></div>
        <div class="stat"><strong>19</strong><span>Documented pages</span></div>
        <div class="stat"><strong>2</strong><span>Application layers</span></div>
      </div>
    </header>

    <nav aria-label="Page sections">
      <a href="#overview">Overview</a>
      <a href="#demo">Live Demo</a>
      <a href="#features">Modules</a>
      <a href="#stack">Technology Stack</a>
      <a href="#architecture">Architecture</a>
      <a href="#commands">Commands</a>
    </nav>

    <section id="overview">
      <h2>1. Project Overview</h2>
      <p>
        Gazelle Global Properties provides a centralized workspace for property and enquiry management.
        Access is separated by user role so administrators, staff members and real estate agents can
        work with the information and actions assigned to them.
      </p>
      <p class="muted">
        The client application is built with Next.js, React and TypeScript. The server application
        uses Node.js, Express, TypeScript and MongoDB through Mongoose.
      </p>
      <div class="note">
        <strong>Role separation:</strong> Admin manages the platform and team; Staff manages
        property records and enquiries; Real Estate Agents work with their assigned properties and enquiries.
      </div>
    </section>

    <section id="demo">
      <h2>2. Live Website &amp; Demo Credentials</h2>
      <p>Open the deployed application using the link below:</p>
      <a class="live-link" href="https://gazelle-global-properties.vercel.app/" target="_blank" rel="noopener noreferrer">
        Visit Gazelle Global Properties
      </a>
      <h3>Demo login accounts</h3>
      <div class="grid">
        <div class="credential">
          <div class="role">Administrator</div>
          <h3>Admin</h3>
          <p><strong>Email:</strong> admin@gazelleglobalproperties.com</p>
          <p><strong>Password:</strong> admin@gazelleglobalproperties.com</p>
        </div>
        <div class="credential">
          <div class="role">Staff workspace</div>
          <h3>Staff</h3>
          <p><strong>Email:</strong> john@gazelleglobalproperties.com</p>
          <p><strong>Password:</strong> StrongPassword123!</p>
        </div>
        <div class="credential">
          <div class="role">Agent workspace</div>
          <h3>Real Estate Agent</h3>
          <p><strong>Email:</strong> sarah@gazelleglobalproperties.com</p>
          <p><strong>Password:</strong> StrongPassword123!</p>
        </div>
      </div>
      <p class="note warning">
        <strong>Demo account notice:</strong> These credentials are included for demonstration
        purposes. Do not use these passwords for real accounts or production systems. If these
        accounts are publicly accessible, change or rotate the passwords when they are no longer needed.
      </p>
    </section>

    <section id="features">
      <h2>3. Application Modules</h2>
      <h3>Admin Module — 7 pages</h3>
      <table>
        <thead><tr><th>No.</th><th>Page</th><th>Functionality</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Dashboard</td><td>Displays platform statistics and shortcuts to key management areas.</td></tr>
          <tr><td>2</td><td>Properties</td><td>Lists and filters properties, with search, status, Agent details and pagination.</td></tr>
          <tr><td>3</td><td>Edit Property</td><td>Updates property details, pricing, location, specifications, amenities, Agent assignment and featured status.</td></tr>
          <tr><td>4</td><td>Enquiry Management</td><td>Searches and filters customer enquiries and displays their status and assigned Agent.</td></tr>
          <tr><td>5</td><td>Team Members</td><td>Lists Staff and Agents with role, account-status filters and search.</td></tr>
          <tr><td>6</td><td>Create Team Member</td><td>Creates a Staff or Agent account with basic account details and an initial password.</td></tr>
          <tr><td>7</td><td>Team Member Details</td><td>Edits team member details and supports account activation or deactivation.</td></tr>
        </tbody>
      </table>

      <h3>Staff Module — 6 pages documented</h3>
      <table>
        <thead><tr><th>No.</th><th>Page</th><th>Functionality</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Property Management</td><td>Lists properties with search, filters, status, pricing and pagination.</td></tr>
          <tr><td>2</td><td>Add New Property</td><td>Creates a property with pricing, location, specifications, amenities and optional Agent assignment.</td></tr>
          <tr><td>3</td><td>Property Details</td><td>Displays property information and supports status changes, image management and Agent assignment.</td></tr>
          <tr><td>4</td><td>Edit Property</td><td>Updates property details, pricing, location, specifications, amenities and Agent assignment.</td></tr>
          <tr><td>5</td><td>Enquiry Management</td><td>Lists customer enquiries with search, filters and pagination.</td></tr>
          <tr><td>6</td><td>Enquiry Details &amp; Management</td><td>Displays enquiry and customer details; supports status updates, internal notes and Agent assignment.</td></tr>
        </tbody>
      </table>

      <h3>Real Estate Agent Module — 6 pages</h3>
      <table>
        <thead><tr><th>No.</th><th>Page</th><th>Functionality</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Dashboard</td><td>Displays the Agent's assigned property and enquiry statistics with workspace shortcuts.</td></tr>
          <tr><td>2</td><td>My Properties</td><td>Lists assigned properties with search, filters, pricing, status and pagination.</td></tr>
          <tr><td>3</td><td>Property Details</td><td>Displays property information, images, location, specifications and amenities; supports image management.</td></tr>
          <tr><td>4</td><td>Edit Property</td><td>Updates permitted property details, pricing, location, specifications and amenities.</td></tr>
          <tr><td>5</td><td>My Enquiries</td><td>Lists assigned customer enquiries with search, purpose/status filters and pagination.</td></tr>
          <tr><td>6</td><td>Enquiry Details &amp; Management</td><td>Displays customer and property details and supports enquiry status updates and internal notes.</td></tr>
        </tbody>
      </table>
      <p class="muted">Note: The Staff Dashboard file has not been included in the pages documented so far.</p>
    </section>

    <section id="stack">
      <h2>4. Technology Stack</h2>
      <div class="grid">
        <div class="tech-card">
          <h3>Client-side</h3>
          <p class="muted">Next.js application</p>
          <span class="tag">Next.js 16</span><span class="tag">React 19</span>
          <span class="tag">TypeScript 5</span><span class="tag">Tailwind CSS 4</span>
          <span class="tag">Axios</span><span class="tag">React Hook Form</span>
          <span class="tag">Zod</span><span class="tag">Leaflet</span>
          <span class="tag">React Leaflet</span><span class="tag">Lucide React</span>
          <span class="tag">Sonner</span>
          <p><strong>Supporting tools:</strong> ESLint, Tailwind Turbopack integration and React/Node type definitions.</p>
        </div>
        <div class="tech-card">
          <h3>Server-side</h3>
          <p class="muted">Node.js and Express API</p>
          <span class="tag">Node.js</span><span class="tag">Express 5</span>
          <span class="tag">TypeScript</span><span class="tag">MongoDB</span>
          <span class="tag">Mongoose</span><span class="tag">JWT</span>
          <span class="tag">bcryptjs</span><span class="tag">Zod</span>
          <span class="tag">Multer</span><span class="tag">Cloudinary</span>
          <span class="tag">Nodemailer</span><span class="tag">Helmet</span>
          <span class="tag">CORS</span><span class="tag">Rate Limit</span>
          <span class="tag">Cookie Parser</span><span class="tag">dotenv</span>
          <p><strong>Supporting tools:</strong> tsx, nodemon and TypeScript type packages.</p>
        </div>
      </div>

      <h3>Client-side package highlights</h3>
      <table>
        <thead><tr><th>Technology</th><th>Purpose</th></tr></thead>
        <tbody>
          <tr><td>Next.js</td><td>React framework for the client application and routing.</td></tr>
          <tr><td>React</td><td>Component-based user interface.</td></tr>
          <tr><td>TypeScript</td><td>Static typing for application code.</td></tr>
          <tr><td>Tailwind CSS</td><td>Utility-first styling.</td></tr>
          <tr><td>Axios</td><td>HTTP communication with the server API.</td></tr>
          <tr><td>React Hook Form + Zod</td><td>Form state management and schema validation.</td></tr>
          <tr><td>Leaflet + React Leaflet</td><td>Interactive maps and location display.</td></tr>
          <tr><td>Lucide React</td><td>Interface icons.</td></tr>
          <tr><td>Sonner</td><td>Toast notifications.</td></tr>
        </tbody>
      </table>

      <h3>Server-side package highlights</h3>
      <table>
        <thead><tr><th>Technology</th><th>Purpose</th></tr></thead>
        <tbody>
          <tr><td>Express</td><td>HTTP API and server routing.</td></tr>
          <tr><td>Mongoose</td><td>MongoDB object modelling and database access.</td></tr>
          <tr><td>JWT</td><td>Token-based authentication support.</td></tr>
          <tr><td>bcryptjs</td><td>Password hashing.</td></tr>
          <tr><td>Multer + file-type</td><td>File upload handling and file-type detection.</td></tr>
          <tr><td>Cloudinary</td><td>Cloud media storage and management.</td></tr>
          <tr><td>Nodemailer</td><td>Email sending.</td></tr>
          <tr><td>Helmet, CORS, express-rate-limit</td><td>Security-related HTTP headers, cross-origin configuration and request limiting.</td></tr>
          <tr><td>Zod</td><td>Data validation.</td></tr>
          <tr><td>dotenv</td><td>Environment-variable configuration.</td></tr>
        </tbody>
      </table>
      <p class="note">
        The package lists indicate the technologies and libraries installed in the project.
        A listed dependency does not by itself confirm that every feature is currently implemented
        or configured.
      </p>
    </section>

    <section id="architecture">
      <h2>5. High-level Architecture</h2>
      <div class="panel">
        <p><strong>Client application</strong> — Next.js, React and TypeScript user interface.</p>
        <p style="text-align:center;color:#8190a8;font-size:1.4rem;margin:0">↕</p>
        <p><strong>HTTP/API layer</strong> — Axios on the client communicates with the Express server.</p>
        <p style="text-align:center;color:#8190a8;font-size:1.4rem;margin:0">↕</p>
        <p><strong>Server application</strong> — Express and TypeScript handle API requests and application logic.</p>
        <p style="text-align:center;color:#8190a8;font-size:1.4rem;margin:0">↕</p>
        <p><strong>Data and external services</strong> — MongoDB via Mongoose; Cloudinary and email support through installed packages.</p>
      </div>
      <p class="muted">
        This is a high-level representation based on the supplied package files and page descriptions.
        Exact API routes, database collections and deployment infrastructure were not provided.
      </p>
    </section>

    <section id="commands">
      <h2>6. Development Commands</h2>
      <div class="grid">
        <div class="tech-card">
          <h3>Client</h3>
          <p>Install dependencies:</p><p><code>npm install</code></p>
          <p>Run development server:</p><p><code>npm run dev</code></p>
          <p>Create production build:</p><p><code>npm run build</code></p>
          <p>Run production server:</p><p><code>npm run start</code></p>
          <p>Run lint:</p><p><code>npm run lint</code></p>
        </div>
        <div class="tech-card">
          <h3>Server</h3>
          <p>Install dependencies:</p><p><code>npm install</code></p>
          <p>Run development server:</p><p><code>npm run dev</code></p>
          <p>Build TypeScript:</p><p><code>npm run build</code></p>
          <p>Run production server:</p><p><code>npm run start</code></p>
          <p>Type-check:</p><p><code>npm run typecheck</code></p>
          <p>Run admin setup script:</p><p><code>npm run admin:setup</code></p>
        </div>
      </div>
      <p class="note">
        Run each command from its respective client or server project directory.
        Configure the required environment variables before starting the server.
      </p>
    </section>

    <footer>
      Gazelle Global Properties — Project README
    </footer>
  </main>
</body>
</html>
