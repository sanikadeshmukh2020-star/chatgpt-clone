# SigmaGPT – AI Chatbot Application

SigmaGPT is a ChatGPT-inspired AI chatbot application built using the MERN stack. It provides a conversational interface where users can interact with an AI assistant, create new conversations, and manage their chat history.

## 🚀 Features

- AI-powered chatbot interface
- New chat creation
- Multiple conversation threads
- Chat history management
- Delete previous conversations
- Markdown response rendering
- Code syntax highlighting
- Typing-style response animation
- React-based responsive interface
- MongoDB database integration

## 🛠️ Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- React Markdown

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- OpenAI API

## 📁 Project Structure

```text
chatgpt-clone/
│
├── backend/
│   ├── models/
│   │   └── Thread.js
│   ├── routes/
│   │   └── chat.js
│   ├── utils/
│   │   └── Openai.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── Chat.jsx
│   │   ├── ChatWindow.jsx
│   │   ├── Sidebar.jsx
│   │   └── CSS files
│   ├── package.json
│   └── index.html
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd chatgpt-clone
```

### 3. Backend Setup

```bash
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=8080
MONGO_URI=mongodb://127.0.0.1:27017/chatgpt
OPENAI_API_KEY=your_openai_api_key
```

Start the backend:

```bash
node server.js
```

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| OPENAI_API_KEY | OpenAI API key |

**Important:** Never upload your `.env` file or expose your API key on GitHub.

## 🗄️ Database

MongoDB is used to store conversation threads and messages.

Each conversation can contain:
- Thread ID
- Conversation title
- User messages
- Assistant responses
- Created and updated timestamps

## 🔌 API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/chat` | Send a chat message |
| GET | `/api/thread` | Fetch all conversations |
| GET | `/api/thread/:threadId` | Fetch a conversation |
| DELETE | `/api/thread/:threadId` | Delete a conversation |

*These endpoints are defined in the chat router; the backend server must mount that router before they are available.*

## 🎯 Project Objective

The objective of this project is to develop an AI-powered conversational application using the MERN stack while learning frontend development, backend API integration, database management, and AI integration.

## 👩‍💻 Author

**Sanika**

GitHub: [Your GitHub Profile](https://github.com/)

---

⭐ If you find this project interesting, don't forget to star the repository!
