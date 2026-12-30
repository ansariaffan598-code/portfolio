# Ansari Affan portfolio

My personal portfolio site, built with Next.js.

## Where to change things

- **All text** (projects, numbers, links, experience) is in `data/site.ts`.
- **Screenshots**: put images in `public/projects/<project-name>/`, then list them in that project's `images` in `data/site.ts`, for example `images: ["/projects/taskregister/1.png"]`.
- **Demo video**: paste a link (YouTube unlisted, Loom or Google Drive) into the project's `video`.
- **Public code**: once a repo is public, paste its GitHub link into the project's `code`.
- **Resume**: replace `public/Ansari_Affan_Resume.pdf` with the new file, keeping the same name.
- **Colours and fonts** are in `app/globals.css`.

The easiest way is to open this folder in Claude Code and say what you want changed.

## Run it on your laptop

```
npm install
npm run dev
```

Then open http://localhost:3000

## Rules

- Never put real customer names, phone numbers, order IDs or revenue in screenshots. Blur them or use dummy data.
- Get your manager's OK before publishing company money figures.
