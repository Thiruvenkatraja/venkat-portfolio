# Thiruvenkat Raja: portfolio

React 19 + Vite + Framer Motion. Three colour themes (Midnight, Daylight, Orchid), a scroll-drawn experience timeline, and projects loaded live from GitHub.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
npm run preview  # preview the build
```

## Edit your content

Everything lives in `src/data.js`: name, intro, email, LinkedIn URL, about text, jobs, skills.
Add your `email` and `linkedin` there and the Contact buttons appear automatically.
Themes live in `src/index.css` (the three `:root[data-theme=...]` blocks) and `src/themes.js`.

## Deploy

- **Vercel / Netlify**: import the repo, build command `npm run build`, output folder `dist`.
- **GitHub Pages**: set `base: '/<repo-name>/'` in `vite.config.js`, build, and publish `dist`.

## Images and photo

The hero code window and the About portrait are SVG illustrations (`src/components/Art.jsx`) that follow the active theme.
To show your own photo instead, put it in `public/images/me.jpg` and set `photo: '/images/me.jpg'` in `src/data.js`.

## Stack icons

Icons come from `react-icons` and are mapped by skill name in `src/icons.jsx`. Add a new skill name there to give it an icon.

## Contact form (EmailJS)

The contact form sends email straight from the browser with [EmailJS](https://www.emailjs.com/).

1. Create a free EmailJS account.
2. **Email Services** > Add new service (Gmail, Outlook, etc.) and connect your mailbox. Copy the **Service ID**.
3. **Email Templates** > Create new template. Set:
   - **To email**: your own address
   - **Reply-To**: `{{from_email}}`
   - **Subject**: `New portfolio message from {{from_name}}`
   - **Content**: `From: {{from_name}} ({{from_email}})` and then `{{message}}`
   Copy the **Template ID**.
4. **Account** > General: copy your **Public Key**.
5. Copy `.env.example` to `.env` and paste the three values. Restart `npm run dev`.
6. On Vercel/Netlify, add the same three `VITE_EMAILJS_*` variables in the project settings before building.

The field names in the form (`from_name`, `from_email`, `message`) must match the variables in your template.
