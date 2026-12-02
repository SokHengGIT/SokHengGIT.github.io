# Seng Sokheng — Full Stack Developer Portfolio

A modular, production-ready developer portfolio built with **React 18**, **Vite**, **Tailwind CSS**, and **Framer Motion**, paired with automated **GitHub Actions CI/CD** deployment to GitHub Pages and an optional **Node.js/Express + Telegram Bot** contact API.

## Project Architecture

```text
sokheng-fullstack-portfolio/
├── .github/workflows/deploy.yml   # Automated CI/CD build & deploy to GitHub Pages
├── src/
│   ├── data/portfolioData.js      # Centralized data layer (projects, skills, timeline)
│   ├── components/
│   │   ├── Navbar.jsx             # Sticky glass header + theme toggle
│   │   ├── Hero.jsx               # Animated hero + 4-language interactive code viewer
│   │   ├── Projects.jsx           # Category-filterable project grid
│   │   ├── ProjectModal.jsx       # Deep-dive modal (Overview, Architecture, Sample Code)
│   │   ├── Skills.jsx             # Interactive skills matrix mapped to real builds
│   │   ├── Timeline.jsx           # Education, training & work experience
│   │   ├── Contact.jsx            # API-ready contact form + one-click copy
│   │   └── Footer.jsx
│   ├── App.jsx
│   └── main.jsx
├── server/                        # Optional Express contact API + Telegram webhook + Dockerfile
├── vite.config.js
└── package.json
```

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Deploy to GitHub Pages (Automated CI/CD)

1. Create a public repository on GitHub (recommended name: `SokHengGIT.github.io` for a clean root URL `https://sokhenggit.github.io/`, or `portfolio` for `https://sokhenggit.github.io/portfolio/`).
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial full stack portfolio"
   git branch -M main
   git remote add origin https://github.com/SokHengGIT/portfolio.git
   git push -u origin main
   ```
3. In your GitHub repo, go to **Settings -> Pages**.
4. Under **Build and deployment -> Source**, select **GitHub Actions**.
5. GitHub Actions will automatically build `dist/` and publish your live HTTPS site on every push to `main`.

## Optional: Run the Full-Stack Contact API

GitHub Pages only hosts static frontend bundles. If you want the Contact form to send instant Telegram alerts to your phone:

1. Deploy the `/server` folder to Render, Railway, or your AWS EC2 instance (using the included `Dockerfile`).
2. Copy `server/.env.example` to `server/.env` and add your `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`.
3. Set `VITE_API_URL=https://your-api-domain.com` as a repository secret/env variable before building the frontend.
