# 🧛‍♂️ JogoAulaIgor — *3D Vampire Experience*

> A 3D interactive vampire-themed game built with **React Three Fiber** and **Express.js** — mixing creativity, code, and a bite of fun!

<div align="center">

![React](https://img.shields.io/badge/React-18.0-61DAFB?logo=react)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-orange?logo=three.js)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-38B2AC?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-🔥_Fast_Build-646CFF?logo=vite)
![Express.js](https://img.shields.io/badge/Express.js-Backend-000000?logo=express)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

</div>

---

## Overview

Step into a dark and mysterious world 🦇 — control a **vampire** in a 3D environment and interact with the surroundings using **raycasting**.  
Supports:
- 🖱️ Click-based and hover-based interactions  
- 🎯 Visual feedback with a dynamic crosshair  
- ⚡ Responsive and lightweight front-end experience  

> This project combines *frontend magic (React + R3F)* and *backend flexibility (Express.js)* — currently focused on client-side 3D rendering.

---

## 🧠 System Architecture

### Frontend

**Stack Highlights**
- ⚛️ **React 18** + **Vite**
- 🎮 **React Three Fiber** (declarative 3D)
- 💡 **Three.js** (core WebGL)
- 🧩 **Radix UI** + **TailwindCSS** + **shadcn/ui**
- 🔊 **Zustand** for game and audio state
- 🔁 **React Query** for async data and API calls

**3D & UI Features**
- 🌍 Declarative scene with reusable components  
- 🎥 OrbitControls for camera  
- 💫 Raycasting for object detection  
- 🌗 Realistic lighting & shadow mapping  
- 🎯 Overlay UI (crosshair + controls)  

---

### Backend

**Built With**
- **Express.js + TypeScript**  
- 🔍 Custom middleware for logs and errors  
- 🧱 Flexible structure for routes and API expansion  

**Storage Layer**
- 🧠 **Drizzle ORM** with **PostgreSQL (Neon Serverless)**  
- 🗃️ Schema design with `drizzle-kit` migrations  
- ✅ Type-safe CRUD structure ready for persistence  

---

## Database Schema

| Column   | Type   | Description                |
|-----------|--------|----------------------------|
| id        | serial | Primary key               |
| username  | text   | Unique user name          |
| password  | text   | Encrypted password        |

🔍 Runtime validation via **Zod** + shared types between client/server.

---

## Dependencies

| Category | Libraries |
|-----------|------------|
| 🧱 Core | `react`, `vite`, `typescript`, `express` |
| 🎨 3D Graphics | `@react-three/fiber`, `@react-three/drei`, `three` |
| 🎛️ State | `zustand`, `@tanstack/react-query` |
| 🧩 UI | `@radix-ui/*`, `tailwindcss`, `cmdk`, `shadcn/ui` |
| 🧠 Data | `drizzle-orm`, `drizzle-kit`, `zod` |
| 🧮 DB Connection | `@neondatabase/serverless`, `connect-pg-simple` |

---

## 🧑‍💻 Development Setup

### Run Locally

```bash
# Clone this repository
git clone https://github.com/yourusername/JogoAulaIgor.git

# Enter the directory
cd JogoAulaIgor

# Install dependencies
npm install

# Run development mode
npm run dev

#Then open:
https://385dc28f-db52-484e-937b-3d5a51cc38a7-00-3t0y0wek6qp25.kirk.replit.dev/

```
🎧 Assets & Extras

🔊 Audio via HTML Audio API (hit.mp3)

🕹️ Supports .gltf, .glb, .mp3, .ogg, .wav

📱 Fully responsive (custom mobile breakpoint hook)

 🌟 Roadmap

 🧍‍♂️ Character animation improvements

 💾 Persistent game progress with Drizzle ORM

 ⚔️ Enemy AI

 📱 Mobile touch controls

 🔊 Advanced audio system

🧛‍♀️ Contribute or Get Bitten!

Pull requests are welcome!

```bash
# Create a feature branch
git checkout -b feature/awesome-idea

# Commit changes
git commit -m "Add awesome new feature"

# Push to your fork
git push origin feature/awesome-idea
```
```
<div align="center">
🎮 "Code at night, rise at dawn."

🩸 Built with ❤️, React, and a hint of darkness.
Made for learning, exploring, and experimenting with 3D web technologies.

</div>
```
