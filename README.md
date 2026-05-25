# Secure Full-Stack To-Do Application 🚀

A robust, production-ready Task Management application built using Node.js, Express, and MongoDB. This project showcases industry-standard security implementations, including cryptographic password hashing, stateful session management, strict user data isolation, and robust schema validations.

---

## 🏗️ Core Architectural Features

* **Complete CRUD Operations:** Users can create, read, update, and delete tasks dynamically via an EJS-rendered frontend interface.
* **Database Isolation:** Enforces user-specific data tracking. Users are strictly sandboxed and can only interact with tasks tied directly to their unique authenticated account session.
* **Data Sanitation & Validation:** Utilizes Mongoose ODM constraints to sanitize inputs, strip malicious whitespace, and enforce data consistency at the schema level.

---

## 🔒 Security Specifications

* **Password Cryptography (Bcrypt):** User passwords are obfuscated using a blowfish-backed key-derivation hashing function (`bcrypt`) with a workload factor of 10 salt rounds. Plain-text credentials are never processed by or stored in the database.
* **Stateful Session Management:** Leverages `express-session` backed by secure signing keys to isolate user states, handle session persistence, and natively guard dashboard routes from unauthorized access.
* **Environment Configuration:** Sensitive system resources (database connection protocols, cryptographic signing secrets, port allocations) are cleanly extracted out of application logic using decoupled `.env` files.

---

## 🛠️ Tech Stack & Ecosystem

* **Runtime Environment:** Node.js
* **Backend Framework:** Express.js
* **Database Engine:** MongoDB (via Mongoose ODM)
* **View Engine:** Embedded JavaScript Templates (EJS)
* **Security & Auth:** Bcrypt, Express-Session, Dotenv

---

## ⚙️ Installation & Local Setup

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) and a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster account configured.

### 2. Clone and Install Dependencies
```bash
git clone [https://github.com/soheibkaddouri/secure-todo-node-mongodb.git](https://github.com/soheibkaddouri/secure-todo-node-mongodb.git)
cd secure-todo-node-mongodb
npm install
```

### 3. Environment Variable Configuration
Create a `.env` file in the root directory of the project and populate it with your environment parameters (Refer to `.env.example` for reference):

```plaintext
PORT=3000
DB_CONNECT=your_mongodb_connection_string_here
SESSION_SECRET=your_cryptographic_session_secret_here
```

### 4. Boot the Application
# Start the local server
```bash
npm start
```
Once initialized, navigate to [http://localhost:3000](http://localhost:3000) inside your browser to interact with the application.

---

#### 🚀 Push the README to GitHub
Now that your repository is online, you can commit and push this README straight to your profile. Run these commands in your command prompt:

```cmd
git add README.md
git commit -m "docs: add comprehensive technical README"
git push origin main```
