<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- `/` is a hub of section cards (PYQ, Notes, Placement); each section is its own route, and the interview-experience browser lives at `/placement`, so new sections get their own route file rather than growing the home page.
- Interview stories live in the `experiences` table; public reads and submissions go through server functions in `src/lib/experiences.functions.ts` using a publishable-key client, so RLS (approved-only reads, pending-only inserts) is the security boundary.
- Moderation uses `user_roles` + `has_role`; the first account created is auto-granted admin by a trigger, because the owner is the only reviewer.
- `/notes` recreates the published NoteSwap home with scoped design tokens; query-selected library/upload views embed the fixed published HTTPS service, with a same-tab direct fallback and home navigation, because NoteSwap owns accounts, credits, and file authorization; never transfer Student Sphere tokens or copy source-project sign-in code.
- `/pyq` recreates the GEU PYQ Vault course directory with scoped design tokens; only allowlisted course routes embed the fixed published HTTPS archive, with same-tab direct fallback and home navigation, and no Student Sphere session tokens or caller-supplied return URLs are forwarded.
