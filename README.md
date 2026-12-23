# Saurav Daware — Portfolio

Premium dark-themed, responsive Next.js portfolio homepage.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before publishing

1. Replace the `YOUR PHOTO GOES HERE` hero placeholder with your own professional portrait. A good approach is to add `public/images/profile/saurav.jpg` and replace the placeholder in `src/components/Hero.tsx` with `next/image`.
2. Add your current PDF resume at `public/resume/resume.pdf` and add a visible download link.
3. Review all project descriptions and technology lists. The project content is starter copy; adjust it to reflect only work you can publicly discuss.
4. Update the `metadataBase` URL in `src/app/layout.tsx` after purchasing your domain.
5. Confirm the experience dates, titles, and project claims before deployment.

## Structure

- `src/app`: App Router entry points and global styles
- `src/components`: reusable page sections and UI components
- `src/data/portfolio.ts`: editable profile, project, skill, and experience content

The homepage intentionally uses CSS-built project preview illustrations so it runs without external image dependencies. Connect live profile statistics and a contact form in a later phase.
