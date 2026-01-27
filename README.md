# 🎮 Pixel Quiz

Pixel Quiz is a web-based multiplayer quiz platform built with Next.js, Firebase, and MongoDB.  
It provides multiple study modes including quizzes, flashcards, and tests, allowing users to learn individually or compete with others in real time.

The project focuses on combining **gamification**, **collaborative learning**, and **modern web technologies** into a single interactive study system.

---

## 🚀 Features

- 🧠 **Multiple Study Modes**
  - Quiz mode
  - Flashcard mode
  - Test / assessment mode

- 👥 **Real-Time Multiplayer**
  - Create and join quiz rooms
  - Host-controlled game flow
  - Live question progression and results

- 🗂️ **Category-Based Questions**
  - Dynamic quiz categories
  - API-driven question retrieval

- 📊 **Leaderboard & Results**
  - Score tracking
  - Post-game result summary

- 🔐 **Backend Integration**
  - Firebase for real-time functionality
  - MongoDB for persistent data storage

---

## 🛠️ Technologies Used

- Next.js (App Router)
- React
- TypeScript
- Firebase
- MongoDB
- Tailwind CSS

---

## 📁 Project Structure

```text
.
├── app/
│   ├── api/
│   │   ├── categories/
│   │   │   └── route.ts
│   │   └── questions/
│   │       ├── route.ts
│   │       └── [category]/
│   │           └── route.ts
│   │
│   ├── quiz/
│   │   └── page.tsx
│   ├── flashcard/
│   │   └── page.tsx
│   ├── test/
│   │   └── page.tsx
│   ├── multiplayer/
│   │   └── page.tsx
│   ├── forum/
│   │   └── page.tsx
│   │
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── CategoryButton.tsx
│   ├── FlashcardScreen.tsx
│   ├── ForumScreen.tsx
│   ├── Leaderboard.tsx
│   ├── MultiplayerDemo.tsx
│   ├── NavBar.tsx
│   ├── QuizScreen.tsx
│   ├── TestResultsScreen.tsx
│   └── TestScreen.tsx
│
├── context/
│   └── StudyContext.tsx
│
├── hooks/
│   └── useMultiplayer.ts
│
├── lib/
│   ├── firebase.ts
│   ├── mongodb.ts
│   └── utils.ts
│
├── types/
│   ├── index.ts
│   └── multiplayer.ts
│
└── README.md
