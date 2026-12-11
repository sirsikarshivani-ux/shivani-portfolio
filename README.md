# Personal Resume & Bio-data Website — Shivani Sirsikar

A clean, responsive, multi-page personal portfolio website built with **HTML5**, **CSS3**, **JavaScript**, and **jQuery** for College Programming Assignment 1.

---

## 1. Project Folder Structure

```text
Portfolio/
├── index.html             # Page 1: Home (Introduction, highlights, navigation)
├── resume.html            # Page 2: Resume (About, Education, Skills, Projects, Activities)
├── biodata.html           # Page 3: Bio-data (Structured personal & academic summary)
├── contact.html           # Page 4: Contact (Links + JavaScript-validated form)
├── css/
│   └── styles.css         # External CSS3 stylesheet + responsive & print styles
├── images/
│   └── profile.jpg        # Portrait photo shown on the Home page
├── js/
│   ├── main.js            # Vanilla JS (form validation, download/print PDF, footer year)
│   └── jquery-features.js # jQuery (mobile menu, smooth scroll, scroll-to-top, project toggle)
└── README.md              # Local run instructions, GitHub Pages guide & checklist
```

---

## 2. Personal Information Status

All resume, contact, bio-data, and hobby details have been filled in across the pages (`index.html`, `resume.html`, `biodata.html`, and `contact.html`). You can still edit any text directly in the HTML files at any time.

---

## 3. How to Run the Website Locally

### Option A: Open Directly in Any Browser
1. Open the `d:\Portfolio` folder.
2. Double-click **`index.html`** to open it in Chrome, Edge, or Firefox.
3. Click the navigation links (**Home**, **Resume**, **Bio-data**, **Contact**) to test all four pages.

### Option B: Using VS Code Live Server (Recommended for Development)
1. Open the `d:\Portfolio` folder in **VS Code**.
2. Install the **Live Server** extension (by Ritwick Dey) if not already installed.
3. Right-click **`index.html`** and select **Open with Live Server**.
4. The site opens at a local URL such as `http://127.0.0.1:5500/index.html`.

---

## 4. Step-by-Step Guide to Host on GitHub Pages (Free Cloud Hosting)

### Step 1: Create a GitHub Repository
1. Log in to [GitHub](https://github.com/) (or create a free account).
2. Click the **`+`** icon in the top-right corner and choose **New repository**.
3. Enter a repository name, for example: `shivani-portfolio` (or `<your-username>.github.io` if you want a root user URL).
4. Keep the repository **Public** (required for free GitHub Pages on standard accounts).
5. Click **Create repository**.

### Step 2: Upload the Project Files
You can upload directly through the GitHub website (easiest for beginners) or using Git commands.

**Method A — Upload via GitHub Web Browser:**
1. On your new repository page, click **uploading an existing file**.
2. Drag and drop all files and folders from `d:\Portfolio` (`index.html`, `resume.html`, `biodata.html`, `contact.html`, `css/`, `js/`, `README.md`) into the upload box.
   - *Important:* Make sure `index.html` is in the **root** of the repository (not inside an extra subfolder).
3. Enter a commit message such as `Initial portfolio website upload`.
4. Click **Commit changes**.

**Method B — Upload via Git CLI (PowerShell / Terminal):**
```powershell
cd d:\Portfolio
git init
git add .
git commit -m "Initial portfolio website upload"
git branch -M main
git remote add origin https://github.com/<your-username>/shivani-portfolio.git
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Open your repository on GitHub and click **Settings** (top tab).
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment** &rarr; **Source**, select **Deploy from a branch**.
4. Under **Branch**, choose **`main`** and folder **`/ (root)`**, then click **Save**.

### Step 4: Obtain Your Public Website URL
1. Wait 1&ndash;2 minutes and refresh the **Settings &rarr; Pages** screen.
2. GitHub will display a banner at the top:  
   `Your site is live at https://<your-username>.github.io/shivani-portfolio/`
3. Open that URL in your browser (and on your phone) to verify all pages, CSS styling, and JavaScript/jQuery features.

---

## 5. Assignment Verification Checklist

- [x] **Four separate HTML5 pages**: `index.html`, `resume.html`, `biodata.html`, `contact.html`
- [x] **Semantic HTML5 tags used**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<form>`
- [x] **External CSS3 stylesheet**: `css/styles.css` with navy blue, white, soft lavender, and muted blue palette
- [x] **Responsive design**: Flexbox & CSS Grid layouts tested across desktop, tablet, and mobile breakpoints
- [x] **External JavaScript & jQuery**: `js/main.js` and `js/jquery-features.js` + jQuery 3.7.1
- [x] **Interactive features included**:
  - Responsive mobile navigation menu
  - Smooth scrolling on Resume section links
  - Download Resume (print-to-PDF) button with print stylesheet
  - Contact form validation (Name, Email, Message)
  - Collapsible project details & hover effects
  - Scroll-to-top button
- [x] **Resume & Bio-data accuracy**: Strictly matches provided resume and personal details
- [x] **All Bio-data, Contact, and Hobbies completed**: Phone, email, location, LinkedIn, GitHub, DOB, nationality, languages, and hobbies added
- [ ] **Deployed on GitHub Pages**: Public URL verified live
