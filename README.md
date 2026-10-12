# Preethi JP — Modern Animated React Portfolio 🚀

A high-converting, animated portfolio website tailored for **React Developer**, **Frontend Developer**, **Full Stack Developer**, and **Database-focused** roles.

Designed with **2025/2026 aesthetics**: Bento grid layout, interactive canvas starfield, Framer Motion spring physics, dark cyber-glassmorphic styling, live code inspector, and an in-app interactive resume viewer.

---

## 🌟 Key Features

1. **Recruiter-Targeted Role Switcher**:
   - One-click toggles between **React Developer**, **Frontend Developer**, **Full Stack Developer**, and **Database & Backend**.
   - Dynamically highlights tailored strengths and filters relevant projects.

2. **Interactive Code & SQL Inspector**:
   - Allows hiring managers to directly inspect production code:
     - **React**: Custom hook for loan calculation with memoization & clean state.
     - **Flask / Python**: JWT authentication and transactional REST API endpoints.
     - **MySQL**: Normalized relational schema with foreign key constraints, indexes, and aggregation queries.
   - Includes an interactive **"Test Run"** simulation terminal!

3. **Production Experience Showcase**:
   - Deep dive into **Althi Solutions** (Feb 2025 – Present).
   - Interactive breakdown of key business management modules: **Inventory Management**, **Barcode Generation**, **Payroll Processing**, and **Attendance Tracking**.

4. **Featured Projects with Architecture Modals**:
   - **Easy Finance – DSA Loan Application**: React, Redux, Flask, MySQL, Gemini AI, EmailJS, JWT.
   - **Enterprise ERP Suite**: Inventory & Barcode Suite with Redux Toolkit and SVG barcode generation.
   - **Relational Analytics & Query Console**: MySQL, MongoDB, Node.js, and Flask query benchmarking.

5. **Technical Matrix with Live Search**:
   - Categorized across Frontend, Backend, Databases, and Tools.
   - Real-time search filter and proficiency indicators.

6. **In-App Resume & PDF Viewer**:
   - Modal with one-click **"Print / Save PDF"** and **"Copy Plain Text Resume"** buttons.

7. **Interactive Contact Form**:
   - Role-specific inquiry form with celebratory confetti on submit.
   - One-click email copy button and direct social links (LinkedIn, GitHub).

---

## 🛠️ Tech Stack

- **Frontend Library**: React 18
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS 3 with custom glassmorphism & gradients
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Effects**: HTML5 Canvas Particle Field & Canvas Confetti

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000` to view the live portfolio.

### 3. Build for Production
```bash
npm run build
```
The optimized static build will be placed in the `dist/` directory.

### 4. Preview Production Build
```bash
npm run preview
```

---

## ✏️ How to Customize Your Information

All portfolio text, links, projects, and contact info are centralized in:
📂 `src/data/portfolioData.js`

To update your details:
- **Email & Phone**: Edit `portfolioData.personal.email` and `phone`.
- **LinkedIn / GitHub**: Edit `portfolioData.personal.linkedin` and `github`.
- **Projects & Work**: Update items in `portfolioData.projects` or `portfolioData.experience`.

---

## 🌐 Free 1-Click Deployment Options

### Option A: Vercel (Recommended)
1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Click **Deploy**. Vercel will automatically detect Vite and deploy your live portfolio in under 60 seconds!

### Option B: Netlify
1. Run `npm run build`.
2. Drag and drop the generated `dist/` folder into [Netlify Drop](https://app.netlify.com/drop).
3. Your site is instantly live with a free custom SSL certificate.
