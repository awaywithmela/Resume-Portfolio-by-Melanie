# Vue portfolio architecture

This is a Vue 3 single-page portfolio built with Vite and Tailwind CSS. Components use the Composition API and single-file components. The `@` alias resolves to `src/` in Vite and editor tooling.

## Folder structure

```text
src/
├── main.js                 # Creates and mounts the Vue app; imports global styles
├── app/
│   └── App.vue             # Minimal application root
├── pages/
│   ├── PortfolioPage.vue   # Composes the portfolio sections
│   └── sections/          # Layouts that combine multiple features
├── layouts/
│   ├── PortfolioLayout.vue # Theme provider, content width, footer visibility
│   ├── PortfolioBackground.vue
│   └── PortfolioFooter.vue
├── features/
│   ├── profile/components/
│   ├── experience/components/
│   ├── education/components/
│   ├── skills/components/
│   ├── highlights/components/
│   └── projects/
│       ├── components/    # Client projects, spotlight, grid, reusable project card
│       └── data/          # Personal projects, spotlight projects, client assets
├── shared/
│   ├── components/        # ThemeToggle and FolderCard
│   │   └── effects/       # Reusable visual effects and their styles
│   ├── composables/       # Theme persistence and element visibility
│   └── styles/main.css    # Tailwind, theme tokens, global styles
└── assets/                # Bundled images and icons

docs/                      # Architecture and maintenance guidance
tools/legacy/              # Preserved historical scratch files; not app code
public/                    # Static assets served without bundling
```

## Responsibilities and dependencies

- `app` mounts pages; pages compose layouts and features.
- Page sections own arrangements spanning several features.
- Feature components own their domain UI. Shared components and composables must not import features or pages.
- Project content lives in `features/projects/data`; `ProjectCard.vue` owns the repeated card markup.
- Keep local interaction state close to the component that uses it. Extract reusable stateful behavior into `use…` composables.
- `PortfolioLayout` provides theme state. Descendants consume it through `useTheme`; storage failures do not prevent theme changes.
- `useVisibility` owns its IntersectionObserver and disconnects on unmount.
- Use `@/` for cross-folder imports and relative imports within a feature.
- Keep component-specific styles with their Vue component; put only global themes and shared rules in `shared/styles/main.css`.
- No empty API, store, or router scaffolding is included. Add those layers when real network data, shared domain state, or additional URLs require them.

## Common edits

- **Photozip and Orbit cards:** edit `src/features/projects/data/personalProjects.js`.
- **Screenshot carousel:** edit `src/features/projects/data/spotlightProjects.js`.
- **Client screenshots:** edit `src/features/projects/data/clientProjects.js`.
- **Theme button placement:** edit `src/pages/PortfolioPage.vue`. It sits in document flow, aligned with the left edge of the profile/About Me card.
- **Theme persistence:** edit `src/shared/composables/useTheme.js`.

## Validation

Run `npm run build` after moving components or assets. Check `git diff --check` before committing. The existing Vue project does not yet configure ESLint or TypeScript checking; a successful production build validates module resolution and Vue template compilation, not browser behavior.

Check desktop and mobile layouts, theme switching and persistence, carousel controls, image dialogs, external links, and the Photozip/Orbit cards in the browser after changes.
