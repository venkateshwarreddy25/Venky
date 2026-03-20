# Venky — Developer Portfolio

A sleek, dark-themed portfolio for **Muduganti Venkateshwar Reddy** — Full Stack Developer & ML Enthusiast.

## ✨ Features

- **Responsive** — Mobile-first, works on all screen sizes
- **Dark theme** — Deep navy / black with lime-green accent
- **Animated Hero** — Typewriter role animation, floating blobs, grid background
- **Projects grid** — Filterable by category (Full Stack / ML/AI)
- **Skills panel** — Animated progress bars per category
- **Timeline** — Visual experience/education journey
- **Contact form** — Ready for EmailJS integration

## 🗂 Projects Showcased

| Project | Category | Stack |
|---|---|---|
| E-Commerce Platform | Full Stack | MERN |
| CampHaven | Full Stack | Node/EJS/MongoDB |
| DoctorConnect | Full Stack | MERN + JWT |
| CineVault Movie DB | Full Stack | MERN + TMDB API |
| LifeShield AI | ML/Django | Python, Random Forest, Django |
| PlantVision AI | ML/DL | TensorFlow, CNN, Django |

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 📦 Build

```bash
npm run build
npm run preview
```

## 🌐 Deploy

Deploy the `dist/` folder to **Vercel** or **Netlify**:

```bash
# Vercel
vercel --prod

# Netlify
netlify deploy --prod --dir=dist
```

## 🛠 Tech Stack

- **React 18** + Vite
- **React Router v6**
- **CSS Modules** (no Tailwind — pure custom CSS)
- **Google Fonts** — Bebas Neue, DM Serif Display, Outfit
- **React Icons** for icon set

## 📁 Structure

```
src/
├── components/     Navbar, Footer, Button, Card
├── sections/       Hero, About, Skills, Projects, Experience, Contact
├── pages/          Home, NotFound
├── data/           projects.js, skills.js
├── hooks/          useScroll.js
└── styles/         globals.css
```

## 📬 Contact Integration

To enable real email sending, set up **EmailJS**:
1. Create account at emailjs.com
2. Get your `serviceId`, `templateId`, `publicKey`
3. Replace the `handleSubmit` in `Contact.jsx` with:

```js
import emailjs from '@emailjs/browser';
emailjs.send('SERVICE_ID', 'TEMPLATE_ID', form, 'PUBLIC_KEY');
```
