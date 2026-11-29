# CJD Web Studio — Solo Web Design & Development Agency Website

Production-ready multi-page website for **CJD Web Studio**, founded and developed by **Christopher J. Donalds**. Built with semantic HTML5, Tailwind CSS, and modular Vanilla JavaScript for zero-build portability and instant deployment on GitHub Pages, Vercel, or Netlify.

---

## Repository Structure
- `index.html` — High-converting main landing page featuring Hero, New Build Pricing ($149 / $349 / $699+), Custom Domain Ownership Plan ($25), Pay-As-You-Go Updates ($35 / $50 / $70), Filterable Live Portfolio, and CTAs routing to `intake.html`.
- `intake.html` — Dedicated multi-step Client Project & Update Intake Wizard with URL query pre-selection (`?package=tier1|tier2|tier3|update35|update50|update70`), live price estimator, visual aesthetic & typography selector, interactive 4-swatch color picker, repeatable per-section image uploader, and an auto-compiled **Google Gemini Engineering Build Prompt**.
- `css/styles.css` — Custom styling, ambient hero glow, and micro-interactions.
- `js/app.js` — Modular JavaScript powering both `index.html` and `intake.html`.

---

## Step 1: Connect Your Email to the Intake Form (Required)
1. Open `intake.html` and locate `<form id="projectIntakeForm">`:
   ```html
   <form id="projectIntakeForm"
         action="[https://formsubmit.co/YOUR_EMAIL_HERE@example.com](https://formsubmit.co/YOUR_EMAIL_HERE@example.com)"
         method="POST"
         enctype="multipart/form-data" ...>