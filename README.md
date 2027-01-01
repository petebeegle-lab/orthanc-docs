# orthanc-docs

The Docusaurus site for [orthanc](https://github.com/petebeegle-lab/orthanc),
published at <https://petebeegle-lab.github.io/orthanc-docs/>.

Only the site's tooling is here. The pages are in orthanc's
[`docs/`](https://github.com/petebeegle-lab/orthanc/tree/main/docs): change them
there. Each page's `sidebar_position` sets its place in the sidebar.

The `Site` workflow builds the site from orthanc's `main` and publishes it. It
runs daily, on each push to `main` here, and by hand, so a changed page can take
up to a day to appear. It also builds each pull request here, without publishing.

## Run it locally

You need Node 22.12 or later.

```bash
git clone https://github.com/petebeegle-lab/orthanc
npm ci
npm start
```

Run the clone from the root of this repository: the site reads `orthanc/docs`,
and git ignores `orthanc/`. `npm run build` fails on a broken link, page or
heading link.

## npm advisories don't fail the build

- The `Site` workflow doesn't run `npm audit`. The `Audit` workflow runs it
  weekly and by hand.
- It fails only on critical advisories, because the high ones left on purpose
  would keep a lower threshold red. The log still lists every advisory.
- When it fails, open an issue and fix the advisory, with an override if the
  dependency ranges exclude the fix. If it can't be fixed, record here why it
  stays.
- `overrides` in `package.json` pins fixed versions of indirect packages where
  the ranges of Docusaurus or its dependencies exclude them. Delete an override
  once those ranges allow a fixed version.
- `parse5` 8 is ESM only and `cheerio` loads it with `require()`, so
  `engines.node` is `>=22.12`, where Node 22 allows that without a flag.

**Why.** An advisory is published on its own schedule, not by a change here. If
the build failed on one, it would block unrelated changes. The built site is
static files, so the exposure is CI and a developer's machine, not a running
service.

**Rules out.** `npm audit` in the `Site` workflow, and `npm audit fix --force`,
which downgrades Docusaurus.
