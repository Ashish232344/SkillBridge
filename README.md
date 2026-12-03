# SkillBridge – Student Peer-to-Peer Skill Exchange Platform

SkillBridge is a web-based platform that allows students to share their knowledge, learn new skills, and connect with other students.

The platform encourages peer-to-peer learning by allowing students to become both teachers and learners.

## Features

- **Student Registration:** Create a student account.
- **Secure Login:** Authenticate using email and password.
- **Student Profile:** Manage personal information, bio, skills to teach, and skills to learn.
- **Skill Discovery:** Explore other students and their skills.
- **Send Skill Requests:** Request to learn a skill from another student.
- **Request Management:** View received and sent requests.
- **Accept or Reject Requests:** Manage incoming skill exchange requests.
- **Student Dashboard:** View skill counts and request activity.
- **Protected Routes:** Restrict private pages to logged-in users.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Vite
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB
- Mongoose

### Development Tools
- Visual Studio Code
- Git and GitHub
- MongoDB Compass

## Project Structure

```text
SkillBridge/
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── fronted/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Ashish232344/SkillBridge.git
cd SkillBridge
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/skillbridge
JWT_SECRET=your_private_secret_key
```

Use your own secure JWT secret. Never upload your `.env` file to GitHub.

### 4. Start the Backend

From the `backend` folder, run:

```bash
node server.js
```

The backend will run at:

`http://localhost:5000`

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd fronted
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

`http://localhost:5173`

## Database

SkillBridge uses MongoDB to store student accounts, profiles, skills, and skill exchange requests.

Make sure MongoDB is installed and running before starting the backend.

## Future Improvements

- Profile completion indicator
- Real-time notifications
- Improved student search and filtering
- Student ratings and feedback
- Online peer-learning sessions

## Project Information

**Project Name:** SkillBridge

**Project Type:** Student Peer-to-Peer Skill Exchange Platform

**Developer:** Ashish Chauhan

**GitHub Repository:** https://github.com/Ashish232344/SkillBridge

---

*SkillBridge – Share Your Skills. Learn Something New.*