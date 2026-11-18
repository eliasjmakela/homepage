# CLAUDE.md

## Blog posts

Never commit or push an unfinished blog post without Elias's explicit permission.

Every `.mdx` file in `src/content/blog/` is picked up by the glob in `src/lib/blog.ts`, so committing a draft and pushing `production` publishes it on the live site. A post counts as unfinished unless Elias has said it's ready. Signs of a draft include:

- the file is untracked or has uncommitted changes you didn't make
- placeholder frontmatter, e.g. a date like `2026-xx-09`, or a `description` copied from another post
- text that stops mid-thought or still has TODOs

When staging, add only the specific files for the task (no `git add -A` or `git add .`), and say in your summary if you left a draft out.
