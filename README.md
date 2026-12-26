# MeridianGrid website

Next.js (App Router), Tailwind CSS v4. Run `npm run dev`, check with `npm run lint` and `npm run build`.

## Where things live

- `lib/services.ts`: all service pages, their SEO titles and the homepage problem picker. Add an entry and the page, menus and sitemap follow.
- `lib/work.ts`: client sites and own products. Client images are full-page screenshots (`-full.webp`, 1120 wide), product images are 1280x800, both in `public/work`.
- `app/components/Scroll.tsx`: gives its children scroll progress as the CSS variable `--p`; the scroll effects are plain CSS in `globals.css`.
- `app/components/Scene.tsx`: the animated demo for each service.
- `lib/site.ts`: phone, email, hours and registration numbers.

## Contact form

Copy `.env.example` to `.env.local` and add a Resend API key to receive enquiries by email. Set the same variables on the host and redeploy. Without a key the form opens WhatsApp or the visitor's email app with the message filled in.
