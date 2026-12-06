// The database as tests use it: the app's handle with its query methods (`QueryDb`), which feature code holds without
// them. Tests seed and read tables directly through it.
import type { DatabaseSync } from "node:sqlite";
import * as open from "../../src/db/open.ts";
import { queryDb, type QueryDb } from "../../src/db/query-db.ts";

export type Db = QueryDb;

/** `connectDb` of src/db/open.ts, with the query methods. */
export const connectDb = async (...args: Parameters<typeof open.connectDb>): Promise<Db> => queryDb(await open.connectDb(...args));
/** `dbFor` of src/db/open.ts, with the query methods. */
export const dbFor = async (sync: DatabaseSync): Promise<Db> => queryDb(await open.dbFor(sync));
/** `openDb` of src/db/open.ts, with the query methods. */
export const openDb = async (): Promise<Db> => queryDb(await open.openDb());

/** The repositories upstream's new database tracked, which the tests that call `trackUpstreamRepos` use as their fixtures. */
export const UPSTREAM_REPOS = ["photocraft", "pdfcraft", "wordcraft", "filmcraft", "gridcraft", "lightcraft", "cadcraft", "vectorcraft", "effectcraft", "designcraft", "deckcraft",
  "artcraft", "soundcraft", "figcraft", "texturecraft", "materialcraft", "stencilcraft", "craft-libs", "craft-launcher", "craft-anything", "craft-i18n", "craft-fonts",
  "font-preview-service", "artcraft-services", "egui", "winit"];

/**
 * Makes a new database track upstream's repositories in place of the seeded ones (ADD's, src/schema.sql), as if they had been
 * the seed. For a test whose fixtures are upstream's names without tracking them itself.
 */
export async function trackUpstreamRepos(db: Db): Promise<void> {
  const at = new Date().toISOString().replace(/\.\d+Z$/, "Z");
  await db.run(db.k.deleteFrom("main.tracked_repos").where("added_by", "=", "seed"));
  await db.run(db.k.deleteFrom("main.ever_tracked_repos"));
  await db.run(db.k.insertInto("main.tracked_repos").values(UPSTREAM_REPOS.map((name) => ({ name, added_by: "seed", added_at: at }))));
}
