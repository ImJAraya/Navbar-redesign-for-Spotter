# Spotter Navbar Redesign

This project implements a modern and elegant navigation bar for the Spotter.ai website, featuring a glassmorphism style and fully responsive design.

---

## 🎨 Features

* **Glassmorphism**: translucent background with blur effect (`backdrop-blur`) for a sophisticated look.
* **Dark theme**: base background in `gray-900/80` with cyan accents (`cyan-400`).
* **Dynamic desktop dropdowns**: submenus that appear on hover.
* **Mobile menu**:

  * Hamburger toggle icon (`lucide-react`).
  * Full-width dropdown revealing sections.
  * Expandable submenus with chevron icons (`ChevronDown`, `ChevronUp`).
  * Underline (`border-b-2`) that matches the text width.
* **Dividers**: separation between items using `divide-x` on desktop and `border-cyan-400` on mobile.
* **Smooth animations**: color and underline transitions with `transition-colors duration-200`.

## 🚀 Technologies

* [Next.js](https://nextjs.org/) (App Router)
* [Tailwind CSS](https://tailwindcss.com/)
* [lucide-react](https://lucide.dev/) (SVG icons)

## 📂 Project Structure

```
spotter-navbar/
├── components/
│   └── Navbar.jsx
├── public/
│   └── spotter-dots.svg
├── src/
│   └── app/
│       └── page.jsx
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## 💻 Installation & Development

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/spotter-navbar.git
   cd spotter-navbar
   ```
2. Install dependencies:

   ```bash
   npm install
   ```
3. Run in development mode:

   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Production Build

```bash
npm run build
npm start
```

## 🚢 Deploying to Vercel

1. Push your code to GitHub:

   ```bash
   git add .
   git commit -m "Initial navbar redesign"
   git push origin main
   ```
2. In Vercel, click **New Project** and select `spotter-navbar`.
3. Vercel will detect Next.js and configure the build automatically.
4. On every push to `main`, Vercel redeploys the app.

## 🔧 Customization

* **Menu items**: edit the `menu` array in `components/Navbar.jsx`.
* **Colors**: modify `theme.extend.colors` in `tailwind.config.js`.
* **Typography**: adjust the global font in `globals.css`.

---

## 📝 License

This project is licensed under the MIT License.

---

Made with ❤️ by ImJAraya(https://github.com/ImJAraya)
