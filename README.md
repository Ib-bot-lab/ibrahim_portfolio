# Developer Portfolio

A black-and-gold animated portfolio built with React + Vite. Projects are managed from a secret admin dashboard backed by Firebase, with image uploads to Cloudinary.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

The site works right away with placeholder content. Firebase and Cloudinary are only needed for the admin area and the contact form.

## Make it yours

| What | Where |
|---|---|
| Name, bio, email, socials, stats, testimonial | `src/data/site.js` |
| Services, AI services, skills, experience | `src/data/site.js` |
| Placeholder projects (used before Firebase is connected) | `src/data/projects.js` |
| Hero photo | `public/hero.png` (transparent PNG) |
| Colours & fonts | top of `src/styles/global.css` |

## Pages

- `/` Home: hero, intro, services, featured projects, AI section, stats
- `/about` About: bio, skills, experience timeline
- `/projects` All projects, as a list with a hover preview or as a grid, with filters
- `/projects/:slug` Project detail: description, tech, links, gallery
- `/contact` Contact form
- `/admin/login` and `/admin` Secret admin area

### Secret button

The **full stop at the end of "Let's work together."** in the footer of every page is a button that opens `/admin/login`.

## Connect Firebase (login + database)

1. Create a project at <https://console.firebase.google.com>.
2. **Build → Authentication → Sign-in method** → enable **Email/Password**.
3. **Authentication → Users → Add user** → create your admin account (email + password).
4. **Build → Firestore Database → Create database**.
5. **Firestore → Rules** → paste the contents of `firestore.rules`, replace `you@example.com` with your admin email, and click **Publish**.
6. **Project settings → General → Your apps → Web app (</>)** → copy the config values.
7. Copy `.env.example` to `.env` and fill in the `VITE_FIREBASE_*` values.
8. Restart `npm run dev`.

Now click the secret dot and sign in. In the dashboard you can click **Import sample projects** to start from the placeholders, or add your own.

## Connect Cloudinary (image uploads)

1. Create an account at <https://cloudinary.com>.
2. **Settings → Upload → Upload presets → Add upload preset** → set **Signing mode: Unsigned** → save and copy the preset name.
3. In `.env` set `VITE_CLOUDINARY_CLOUD_NAME` (shown on your dashboard) and `VITE_CLOUDINARY_UPLOAD_PRESET`.
4. Restart `npm run dev`.

Cover and gallery images are then uploaded straight from the project editor. Cloudinary serves resized, optimised versions automatically.

## Project fields

Title, slug, short description, full description (blank line = new paragraph), category, tech stack, role, client, year, duration, live URL, GitHub URL, cover image, gallery, accent colour (for the generated cover when there's no image), featured flag, and display order.

## Deploy

Works on Vercel or Netlify. Add the same `VITE_*` environment variables in the host's settings. Because the site is a single-page app, configure a rewrite of all paths to `/index.html`; Vercel handles this automatically for Vite.
