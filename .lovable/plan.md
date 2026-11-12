# Interview Experience Discovery

## Build
- Replace the empty home screen with a complete interview-experience discovery page.
- Add a clear brand header with Explore, Sort, and Share Experience actions.
- Add a prominent company search with useful suggestion chips.
- Showcase popular interview stories with company, role, difficulty, outcome, timing, and engagement details.
- Add compact filters and a ranked-company panel to make browsing feel practical.
- Make search and sorting work locally, with a responsive mobile layout.

## Visual direction
- Use a light, Apple-like visual system with crisp blue accents.
- Keep the interface editorial and information-rich rather than marketing-heavy.
- Use subtle motion and strong accessibility states without decorative clutter.

## Technical details
- Implement the experience as the `/` route with route-specific social metadata.
- Extend the shared Tailwind v4 semantic tokens and avoid hardcoded colors in page markup.
- Use Lucide icons and native React state; no backend or accounts are needed for this version.
- Update the project architecture note and verify the rendered experience on desktop and mobile.