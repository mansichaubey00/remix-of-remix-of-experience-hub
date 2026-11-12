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

- Keep discovery data local to the index route until persistence is requested, because the current experience is browse-only.
- Interview stories live in the `experiences` table; public reads and submissions go through server functions in `src/lib/experiences.functions.ts` using a publishable-key client, so RLS (approved-only reads, pending-only inserts) is the security boundary.
- Moderation uses `user_roles` + `has_role`; the first account created is auto-granted admin by a trigger, because the owner is the only reviewer.
