# Spotter Navbar Redesign

Este proyecto contiene una implementación de barra de navegación moderna y elegante para la web Spotter.ai, siguiendo un estilo "glassmorphism" y totalmente responsive.

---

## 🎨 Características

* **Glassmorphism**: fondo translúcido y efecto de desenfoque (`backdrop-blur`) para un look sofisticado.
* **Tema oscuro**: fondo base en `gray-900/80` con acentos en turquesa (`cyan-400`).
* **Dropdowns dinámicos (Desktop)**: submenús que aparecen al pasar el cursor.
* **Menú móvil**:

  * Ícono hamburguesa toggle (`lucide-react`).
  * Dropdown full-width que despliega secciones.
  * Submenús expandibles con flechas (`ChevronDown`, `ChevronUp`).
  * Subrayado (`border-b-2`) ajustado al ancho del texto.
* **Divisores**: separación entre ítems con `divide-x` en desktop y `border-cyan-400` en mobile.
* **Animaciones suaves**: transiciones de color y subrayado con `transition-colors duration-200`.

## 🚀 Tecnologías usadas

* [Next.js](https://nextjs.org/) (App Router)
* [Tailwind CSS](https://tailwindcss.com/)
* [lucide-react](https://lucide.dev/) (íconos SVG)

## 📂 Estructura del proyecto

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

## 💻 Instalación y desarrollo

1. Clona el repositorio:

   ```bash
   git clone https://github.com/tu-usuario/spotter-navbar.git
   cd spotter-navbar
   ```
2. Instala dependencias:

   ```bash
   npm install
   ```
3. Ejecuta en modo desarrollo:

   ```bash
   npm run dev
   ```
4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📦 Build para producción

```bash
npm run build
npm start
```

## 🚢 Deploy en Vercel

1. Empuja tu repo a GitHub:

   ```bash
   git add .
   git commit -m "Initial navbar redesign"
   git push origin main
   ```
2. En Vercel, haz **New Project** y selecciona `spotter-navbar`.
3. Vercel detectará Next.js y configurará el build automáticamente.
4. Al hacer push a `main`, Vercel redeploya la app.

## 🔧 Personalización

* **Menú**: edita el array `menu` en `components/Navbar.jsx`.
* **Colores**: modifica los valores en `tailwind.config.js` bajo `theme.extend.colors`.
* **Tipografía**: ajusta la fuente global en `globals.css`.

---

## 📝 Licencia

Este proyecto está licenciado bajo MIT License.

---

> Hecho con ❤️ por ImJAraya (https://github.com/ImJAraya)
