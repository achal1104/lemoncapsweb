# Lemoncaps Website (React + Vite)

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # output in dist/ (deploy to Vercel / Netlify / Cloudflare Pages)

## Forms
Copy .env.example to .env and set VITE_FORM_ENDPOINT to a secure form service or your API route
(Formspree, Supabase Edge Function, etc). Without it, forms only validate and show a notice that
nothing was sent. Never put secret keys in frontend code.

## Edit content
Text and the 10 project cards are at the top of src/App.jsx. Styles are in src/index.css.
Replace YOUR-DOMAIN.com in index.html, robots.txt and sitemap.xml.
Placeholders still to fill: contact email, phone, office address, social links, legal pages.
