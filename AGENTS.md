# AGENTS.md

The Docusaurus site for [orthanc](https://github.com/petebeegle-lab/orthanc).
`README.md` explains how it fits together.

## Rules

- **No pages here.** The pages are in orthanc's `docs/`. If an issue needs a
  change to one, say so in your summary: it belongs in that repository.
- `orthanc/` is a checkout that git ignores. Never commit it.
- One change, one branch, one pull request. Commit messages and pull request
  titles use Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
- Keep the reason for an npm override, or for an advisory left unfixed, in
  `README.md`.

## Checks

Run these before finishing. They need the pages, so clone orthanc first if
`orthanc/` is missing:

```bash
[ -d orthanc ] || git clone --depth 1 https://github.com/petebeegle-lab/orthanc
npm ci
npm run build
npm run typecheck
```

There are no unit tests. The build is the test: it fails on a broken link, page
or heading link. After a change to `package.json` or `package-lock.json`, run
`npm audit --audit-level=critical` too.
