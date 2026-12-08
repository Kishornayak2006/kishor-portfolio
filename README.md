# Kishor C. — Developer Portfolio

A responsive React portfolio built with Vite, Framer Motion and Lucide icons.

## Features
- Responsive dark-first design with light/dark toggle
- Animated hero, section reveals and project cards
- Interactive terminal (`help`, `about`, `skills`, `projects`, `contact`, `resume`, `clear`)
- Resume PDF download
- GitHub repository integration with curated project fallbacks
- Contact form with optional EmailJS integration; falls back to opening the visitor's email client
- SEO and social preview metadata

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```
The deployable site is generated in `dist/`.

## Resume
The supplied resume is included at `public/Kishor_C_Resume.pdf`. Replace it with a newer PDF using the same filename whenever your resume changes.

## Contact form setup (optional but recommended)
1. Create an account at EmailJS and configure an email service and template.
2. Your template should accept these variables: `from_name`, `reply_to`, `message`.
3. Copy `.env.example` to `.env`.
4. Fill `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`.
5. Restart the dev server and redeploy.

If EmailJS is not configured, the form opens the visitor's default email application with the message pre-filled. Never put a private email-service secret in frontend environment variables; use only the EmailJS public key.

## GitHub integration
The app requests public repositories from `https://api.github.com/users/Kishornayak2006/repos` and prioritizes repositories matching the project names in the resume. If GitHub's unauthenticated rate limit is reached or the API is unavailable, curated project cards remain available.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Add the EmailJS environment variables in Vercel if you enabled the contact form.

## Accuracy notes
Portfolio details are based on the supplied resume. Update the graduation date, CGPA, project status, and links whenever those details change. The site does not claim employment experience.
