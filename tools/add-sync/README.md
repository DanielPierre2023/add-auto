# Upstream sync

`UPSTREAM_COMMIT` is the commit of storytold/autocraft that ADD Auto was last taken from
(AutoCraft 0.1.0). A sync renames the newer upstream changes the same way, merges them and moves
it forward.

ADD Auto is a TypeScript service, not a desktop app: there is no installer, no app icon set and no
release. CI (`.github/workflows/build.yml`) runs `pnpm check`, `pnpm test` and the dashboard build.

## Renames

| Upstream | ADD Auto |
|---|---|
| AutoCraft (display name) | ADD Auto |
| `autocraft` in programs, files, services, images, caches and directories (`autocraft-server`, `autocraft.mjs`, `autocraft-task`, `autocraft-runner`, `autocraft-*.service`, `autocraft.env.example`, `~/.cache/autocraft`) | `add-auto` |
| `autocraft` where GitHub or Discord see it: labels and search qualifiers (`autocraft:waiting`), branches (`autocraft/impl-…`, `autocraft/main-ci-…`), refs (`refs/autocraft/…`), the Discord command `/autocraft`, the MCP server name, the chat author and `via` value, the Codex profile | `add-auto` |
| `AUTOCRAFT_` (settings, e.g. `AUTOCRAFT_BASE_URL`, `AUTOCRAFT_TEST_PG_URL`) | `ADD_AUTO_` |
| `autocraft` as an identifier: a TypeScript property, parameter or object key (`r.autocraft`, `autocraft: null`), the column alias of the item list (`x.autocraft`), the Postgres setting `autocraft.item_plans_rev`, `autocraft_regression_<n>` test names | `add_auto` (a dash is not valid there) |
| `autocraftOnly`, `byAutoCraft`, `AutoCraftTurn`, `BrowseAutocraft`, `AUTOCRAFT_WORD` (camel-case and constant identifiers) | `addAutoOnly`, `byAddAuto`, `AddAutoTurn`, `BrowseAddAuto`, `ADD_AUTO_WORD` |
| storytold/autocraft, `ghcr.io/storytold/autocraft`, `docker.io/storytold/autocraft` | DanielPierre2023/add-auto, `ghcr.io/danielpierre2023/add-auto` |
| `storytold` as the default owner (`DEFAULT_OWNER`, the schema default of `repos.owner`, `GITHUB_ORG` in the dashboard, the image allow-lists, the tests' fixtures) | `DanielPierre2023` |
| "the storytold craft apps" (prompts, README) | "the ADD apps" |
| The repositories a new database tracks (`src/schema.sql`) | ADD's: `add-photo`, `add-pdf`, `add-writer`, `add-film`, `add-grid`, `add-light`, `add-cad`, `add-vector`, `add-effect`, `add-design`, `add-deck`, `add-audio`, `add-fig`, `add-texture`, `add-material`, `add-ani`, `craft-libs`, `craft-launcher`, `craft-anything`, `craft-i18n`, `craft-fonts` |
| The ArtCraft mark (`web/public/artcraft-mark.*`, `Logo.tsx`), `LICENSE-brand.txt` | The ADD mark (`web/public/add-auto-mark.*`, `Logo.tsx`); the brand licence file is gone with the mark |

"a ADD" in English text becomes "an ADD".

The table is applied mechanically, most specific row first. What a mechanical rename cannot decide
is listed next.

## Fixed by hand after the rename

The search filter and a few names are written with a dash where the same word next to them is an
identifier:

- `src/core/item-query.ts`: the filter is `add-auto:` (`"add-auto": "add-auto"` in `ALIASES`, the
  `QueryKey` member), while the row property is `add_auto`.
- `src/data/views/items-browse.ts`: the column alias is `add_auto` (`.as("add_auto")` and the
  `x.add_auto` column list); the `case` of the filter is `"add-auto"`.
- `web/src/modules/maintain/items/views.tsx`: the filter's label key is `"add-auto"`.
- `web/src/modules/connect/views.tsx`: the MCP server key in the sample client config is
  `"add-auto"`.
- `worker/add-auto.mjs`: the Codex profile is `add-auto` (`permissions={add-auto={…}}`), and
  `test/add-auto-runner.test.ts` expects that.
- A display name right after `\n` in a string (`"…\nAutoCraft looks for…"` in
  `src/discord/panel.ts`) is "ADD Auto", not the identifier form.

The default owner is not lower case any more:

- `src/repos.ts` (`trackRepoChecked`) and `src/github/read.ts` (`trackedOwner`) compared a
  lower-cased owner with `DEFAULT_OWNER`; they now lower-case both sides
  (`the default owner written in another case…` in `test/repo-owners.test.ts` guards the first).
- The crate mirror stores and fetches `owner/repo` in lower case, so
  `test/crate-mirror.test.ts` keeps its local folders as `danielpierre2023/…` while the requests
  use `DanielPierre2023/…`.
- Tests that pinned a value derived from the owner's name follow it: the order of
  `trackedOwners` (`test/repo-owners.test.ts`), the length in `elsewhere/a-16`
  (`test/sync-health.test.ts`), the lower-cased login list (`test/allowed-owners.test.ts`), the
  other-case head repository `danielpierre2023/App` (`test/data/mirror-activity.test.ts`) and the
  other-case mention `@Add-Auto-Bot` (`test/github-commands.test.ts`).
- `test/prompt-revisions.test.ts` pins the hash of each prompt's text. Six prompts name the product
  or the apps, so their hashes are this fork's. After a sync that changes a prompt, run the test
  and pin the hashes it prints.

## Two fixes that are not part of the rename

`Git.init` in `src/fixup/git.ts` let two sessions of one job run `git init` in the same new cache
directory at once; the second failed on a file the first was writing, and
`test/cifix-pool.test.ts` then waited for its timeout (about one run in four, on upstream's code
too). `init` now takes turns per directory. If upstream fixes it its own way, take upstream's.

`test/implement-revise.test.ts` rewrote `/work` in every argument of its stand-in pod command,
the helper's own path included, so it failed in a checkout below a directory named `work`, which
is where a GitHub runner puts the repository. The helper's path is now left alone.

## Kept as upstream wrote them

- **craft-common-actions is not forked.** `src/worker/gate.ts` reads the gate workflow from
  `storytold/craft-common-actions` (`GATE_OWNER`) and recognises a call to it in a repository's
  `ci.yml`. The ADD apps build with their own `build.yml` and have no such call, so for them the
  gate lookup finds nothing and a task runs without the gate's packages and environment.
- **The tests' repository names.** The tests use upstream's app names (`photocraft`,
  `designcraft`, …) as fixtures, now under the owner `DanielPierre2023`. Nine test files relied on
  a new database tracking those names; they call `trackUpstreamRepos` (`test/helpers/raw-db.ts`)
  right after opening their database, which puts upstream's list in place of the seeded one. The
  dashboard's mock data (`web/src/api/mock/`) keeps upstream's names too.
- The command alias `craft-auto` (`package.json`), the older key label `craft-automation`
  (`src/dash/server/crypto.ts`) and `craft-runner.service` / `craft-worker.service` in `deploy/`.
- The credit to ArtCraft for the dashboard's components and tokens (`web/NOTICE`, the comments in
  `web/src/ui/atoms/` and `web/src/styles/`), and `docs/ui-design.md`, which describes where the
  look comes from.
- `LICENSE-MIT`'s original copyright line, `LICENSE-APACHE`, `pnpm-lock.yaml`, and the upper part
  of `AGENTS.md` (the shared rules; only `## This repository` is this fork's).
- Numbered links to upstream's issues, pull requests and commits.

## Not compatible with an AutoCraft installation

ADD Auto is a separate product, not a drop-in over AutoCraft's data:

- settings are read from `ADD_AUTO_*` only;
- stored secrets are encrypted under the key label `add-auto` (`src/dash/server/crypto.ts`), so
  values an AutoCraft database encrypted under `autocraft` do not decrypt;
- labels, branches and refs are `add-auto…`, so work AutoCraft left on GitHub is not recognised;
- the Task Runner is `add-auto` and keeps its files in `add-auto-runner`.

## No image is published

Upstream's `docker-publish.yml` builds the image with Docker Hub credentials and pushes it to
`ghcr.io/storytold/autocraft`. This fork has no such workflow and uses no secret. `lockfile.yml`,
`actions.lock` and `dependabot.yml` are removed with it. To deploy, build
`deploy/container/Dockerfile` yourself; the image digest in `deploy/k8s/add-auto.yaml` is an
all-zero placeholder.

## Not checked

The service has not been run against GitHub, Discord, a model provider, Postgres or a cluster in
this fork. In particular `src/mirror.ts` searches with `org:DanielPierre2023`, written for an
organization; DanielPierre2023 is a user account. The dashboard's interface is English only: it
has a translation layer (`web/src/i18n/`) but ships no language.
