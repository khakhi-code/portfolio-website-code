# CodeNest Portfolio Ã¢â‚¬â€ React

A Vite + React version of the CodeNest portfolio. Includes a serverless contact
API that emails enquiries directly to **haseeb6050589@gmail.com** via Resend.

## Run locally

```powershell
cd D:\portfolios\portfolio website code
npm install
npm run dev
```

Open http://localhost:5173.

## Email setup (important)

1. Create a free account at https://resend.com and verify your account.
2. Create an API key at https://resend.com/api-keys and copy it.
3. Copy `.env.example` to `.env.local` and fill in the values:

```env
RESEND_API_KEY=re_your_key_here
CONTACT_TO_EMAIL=haseeb6050589@gmail.com
CONTACT_FROM_EMAIL=CodeNest <onboarding@resend.dev>
```

On the Resend free tier, `onboarding@resend.dev` can send to your own verified
email address Ã¢â‚¬â€ which is exactly where the form sends. Once you own a domain,
verify it in Resend and change `CONTACT_FROM_EMAIL` to something like
`CodeNest <hello@yourdomain.com>`.

The contact API is a serverless function (`api/contact.js`). With the three
environment variables set on the host, messages are emailed to you directly.
During plain `npm run dev`, the route is not available, so the form shows a
friendly fallback asking the client to email you directly.

## Structure

```
portfolio website code/
Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ api/contact.js          # serverless contact function (Resend)
Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ public/assets/          # all images, project galleries, logos
Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ src/
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ data.js             # PROJECTS, DEVOPS, brand links
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ hooks.js            # theme, scroll, cursor, reveal, counters, bars
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ components/
Ã¢â€â€š   Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ Brand.jsx       # official brand icons + socials
Ã¢â€â€š   Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ Layout.jsx      # header, mobile menu, preloader, footer, toast
Ã¢â€â€š   Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ Sections.jsx    # all page sections + contact form
Ã¢â€â€š   Ã¢â€â€š   Ã¢â€â€Ã¢â€â‚¬Ã¢â€â‚¬ Modal.jsx       # gallery lightbox
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ App.jsx
Ã¢â€â€š   Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ main.jsx
Ã¢â€â€š   Ã¢â€â€Ã¢â€â‚¬Ã¢â€â‚¬ styles.css
Ã¢â€Å“Ã¢â€â‚¬Ã¢â€â‚¬ index.html
Ã¢â€â€Ã¢â€â‚¬Ã¢â€â‚¬ .env.example
```

## Customise

- **Profile photo:** replace `public/assets/profile.jpg`.
- **Logo:** replace `public/assets/logo-mark.png`.
- **Projects / galleries:** edit `src/data.js` and the images in `public/assets/projects/`.
- **Contacts:** search `haseeb6050589@gmail.com` and `923286050589` in `src/`.
- **Colours:** `src/styles.css` (`--orange`, `[data-theme="light"]`, `[data-theme="dark"]`).
