#!/usr/bin/env node
// The Task Runner's earlier path, kept for one release: service units and scripts that still start
// `worker/add-auto-task.mjs` run `worker/add-auto.mjs`, which moves them over (`add-auto migrate`).
import { main } from "./add-auto.mjs";
main(process.argv.slice(2)).then((code) => { process.exitCode = code; });
