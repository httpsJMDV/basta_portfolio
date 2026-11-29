# basta_profile

My portfolio, set up like a game menu: a title screen, a main menu, and a page for each section.

Built with React, TypeScript, Vite and GSAP. No backend.

## Run it

```bash
npm install
npm run dev
```

## Edit the content

All the text lives in `src/content/`:

- `profile.ts`: about me, skills, journey, contact links
- `projects.ts`: the project list ("quests") and each one's status
- `menu.ts`: the main menu items, and which character pose each one shows
- `character.ts`: the list of character poses

Project images go in `public/images/`. Character poses are see-through WebP files in `public/character/`.

## Controls

Arrow keys or W/S to move, Enter to select, Esc to go back. Mouse and touch work too.
