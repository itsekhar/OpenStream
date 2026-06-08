# 🎬 OpenStream

**A modern streaming aggregation platform built with Next.js, React, TypeScript, and Tailwind CSS.**

OpenStream is a high-performance streaming platform that enables users to discover and watch free entertainment content from multiple publicly available streaming sources through a unified experience. The platform focuses on premium user experience, responsive design, optimized video playback, and modern frontend architecture.

---

## 🚀 Overview

OpenStream was built to explore the challenges involved in creating large-scale media applications, including:

* Video streaming experiences
* Performance optimization
* Responsive UI systems
* State management
* Media playback controls
* Modern frontend architecture

The application combines multiple entertainment categories including live TV, movies, anime, documentaries, and other free streaming content into a single intuitive interface.

---

## ✨ Features

### 📺 Advanced Video Experience

* Custom-built video player powered by Video.js
* Adaptive bitrate streaming support
* Manual quality selection
* Picture-in-Picture (PiP) mode
* Fullscreen support
* Keyboard shortcuts
* Data Saver Mode for low-bandwidth networks

### 🔍 Content Discovery

* Real-time search experience
* Smart category browsing
* Electronic Program Guide (EPG)
* Channel and program filtering
* Multi-language content support

### 🎨 Modern User Experience

* Responsive design across all devices
* Mobile-first architecture
* Smooth page transitions and animations
* Glassmorphism-inspired UI
* Dark theme optimized for media consumption
* Consistent design system

### ⚡ Performance Focused

* Server Components with Next.js App Router
* Optimized rendering strategies
* Efficient state management using Zustand
* Lazy loading and code splitting
* Fast navigation and page transitions

---

## 🛠️ Tech Stack

### Frontend

* Next.js 16
* React 19
* TypeScript
* Tailwind CSS 4

### UI & Animations

* Framer Motion
* Lucide React
* Tailwind Merge
* Clsx

### Video & Media

* Video.js
* HLS Streaming

### State Management

* Zustand

---

## 📁 Project Structure

```bash
src
├── app
│   ├── guide
│   ├── search
│   ├── settings
│   ├── watch
│   ├── layout.tsx
│   └── page.tsx
│
├── components
│   ├── VideoPlayer.tsx
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── ChannelCard.tsx
│   ├── ProgramInfo.tsx
│   └── EPGTimeline.tsx
│
├── lib
│   ├── store.ts
│   ├── utils.ts
│   └── mockData.ts
│
└── types
    └── index.ts
```

---

## 🚀 Getting Started

### Prerequisites

* Node.js 18+
* npm, yarn, pnpm, or bun

### Installation

Clone the repository:

```bash
git clone https://github.com/itsekhar/OpenStream.git
```

Navigate to the project:

```bash
cd OpenStream
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

---

## 🎯 What I Learned

Building OpenStream helped me gain hands-on experience with:

* Designing scalable React applications
* Advanced state management patterns
* Media streaming and video playback
* Responsive UI architecture
* Performance optimization techniques
* Modern Next.js App Router patterns
* Type-safe application development with TypeScript

---

## 📸 Screenshots

### Home Page

![Home](./public/Screenshots/Screenshot_1.png)

### Video Player

![Player](./public/Screenshots/Screenshot_2.png)

### Channel Guide

![Guide](./public/Screenshots/Screenshot_3.png)

### Search Experience

![Search](./public/Screenshots/Screenshot_4.png)

### Settings

![Settings](./public/Screenshots/Screenshot_5.png)

---

## 👨‍💻 About Me

**Chandrasekhar**

Software Engineer passionate about building modern web applications, scalable systems, and immersive user experiences.

GitHub: https://github.com/itsekhar

LinkedIn: https://www.linkedin.com/in/lchandrasekhar/

---

## ⭐ Support

If you found this project interesting, consider giving it a star. It helps others discover the project and motivates future improvements.

---

*"Building experiences, not just interfaces."*
