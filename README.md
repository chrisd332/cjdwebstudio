# CJD Web Studio — Solo Web Design & Development Agency Website

Production-ready website for **CJD Web Studio**, founded and developed by **Christopher J. Donalds**. Built with semantic HTML5, Tailwind CSS, and modular Vanilla JavaScript for zero-build portability and instant deployment on GitHub Pages, Vercel, or Netlify.

---

## Features Included
- **Transparent Flat-Rate Pricing:**
  - **New Builds:** Career & Resume Launchpad ($149), Small Business & Brand Starter ($349), and Pro Showcase & Custom Web Build ($699+).
  - **Custom Domain & SSL Ownership Plan:** Transparent breakdown of client-owned registrar renewals (~$11–$15/yr via Porkbun/Cloudflare) + $25 one-time DNS & SSL setup (included free with Tier 2 & 3).
  - **Pay-As-You-Go Website Updates:** $35 Quick Refresh, $50 Section Addition, and $70 Page Expansion.
- **Filterable Live Portfolio:** Showcases live deployments (`Virtual Resume`, `The Nocturne Key`, `Humanitarian Data Warehouse & Analytics Portal`, and `Lupus Flare Tracking & Predictive Dashboard`).
- **Dynamic Client Project & Update Intake Form:**
  - Interactive 4-swatch color palette picker with 4 curated presets and a live mini-preview card.
  - Repeatable **Website Sections & Per-Section Image Upload** builder with client-side image thumbnail previews.
  - Wired to **FormSubmit.co** (`enctype="multipart/form-data"`) for zero-backend email + file attachment delivery, plus a client-side **Download JSON Brief** fallback.

---

## Step 1: Connect Your Email to the Intake Form (Required)
1. Open `index.html` and locate line ~338 inside the `<form id="projectIntakeForm">` tag:
   ```html
   <form id="projectIntakeForm"
         action="[https://formsubmit.co/YOUR_EMAIL_HERE@example.com](https://formsubmit.co/YOUR_EMAIL_HERE@example.com)"
         method="POST"
         enctype="multipart/form-data" ...>