# Pratik Sunar — Personal Portfolio

A cozy, calm, one-page portfolio website built with plain HTML, CSS, and JavaScript
(no frameworks needed).

## 📁 Project files

```
pratik-portfolio/
├── index.html               # main page (all sections)
├── style.css                # all styling
├── script.js                # mobile menu + contact form behavior
├── assets/
│   └── pratik-sunar-cv.pdf  # placeholder CV — replace with your real one
└── README.md
```

## 🚀 How to view it locally

Just double-click `index.html`, or open it in your browser directly —
no build tools or servers required.

## ⬆️ How to upload this to GitHub

1. Create a new repository on GitHub (e.g. `pratik-portfolio`). Don't add a
   README/license there — we already have one.
2. On your computer, open a terminal inside this project folder and run:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: portfolio website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/pratik-portfolio.git
   git push -u origin main
   ```

3. Replace `<your-username>` with your actual GitHub username.

## 🌐 How to publish it for free with GitHub Pages

1. Go to your repository on GitHub → **Settings** → **Pages**.
2. Under "Build and deployment", set **Source** to `Deploy from a branch`.
3. Choose the `main` branch and `/ (root)` folder, then click **Save**.
4. After a minute, your site will be live at:
   `https://<your-username>.github.io/pratik-portfolio/`

## ✏️ Things you'll probably want to personalize

- Replace the placeholder email/phone in the **Contact** section of `index.html`.
- Replace `assets/pratik-sunar-cv.pdf` with your real CV (keep the same file name,
  or update the `href` in the CV section if you rename it).
- Update the project cards with your real projects and links.
- The contact form currently just shows a "thank you" message (no backend). If you
  want real emails, connect it to a free service like Formspree or EmailJS.
