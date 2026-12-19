#!/usr/bin/env node
// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// SPDX-License-Identifier: GPL-3.0-only
import { runRegenerateCli } from "./cli.js";

export { runRegenerateCli } from "./cli.js";
export {
  buildPipelineDatasets,
  type ExtractedPob2LuaData,
  extractPob2LuaDataDir,
  type PipelineProfile,
  type RegenerateOptions,
  type RegenerateResult,
  runRegeneratePipeline,
} from "./pipeline_runner.js";

if (import.meta.main) {
  process.exitCode = runRegenerateCli(process.argv.slice(2));
}
