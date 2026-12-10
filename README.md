# Rifki Azis Portfolio

A personal portfolio built with Next.js, React, and TypeScript. Interface uses a Pip-Boy-inspired monochrome green CRT display.

## Requirements

- Node.js 20 or newer
- pnpm

## Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
pnpm build
pnpm start
```

## Portfolio content

Edit JSON files in `src/data/` to update portfolio sections:

- `about.json`: profile and biography
- `techstack.json`: technology list
- `skills.json`: hard and soft skills
- `projects.json`: project records
- `edu-exp.json`: education and experience
- `commits.json`: public GitHub commit snapshot

Commit data is a static snapshot. Update `src/data/commits.json` to refresh it.

## Interface

- ABOUT: About Me, Tech Stack, Skills, and recent GitHub commits
- PROJECTS: project list and details
- EDU & EXP: education and experience records
- CRT and audio toggles
- Reduced-motion support

## Notes

Review sample profile, skills, project, and education/experience details in `src/data/` before publishing. Replace placeholder avatar artwork with your own image if desired.
