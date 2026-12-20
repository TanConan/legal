import { randomBytes } from "node:crypto";

import { loadEnv, type Plugin } from "vite";

import { encode } from "../src/operator/codec.ts";
import { operatorVariables, optionalOperatorFields, type Operator } from "../src/operator/operator.ts";

const MODULE_ID = "virtual:operator";
const RESOLVED_ID = `\0${MODULE_ID}`;

// Provides `virtual:operator`: the operator's details from the OPERATOR_* environment variables (CI secrets, or
// .env.local), encoded with a fresh key per build. They are not VITE_ variables, so they never reach the bundle as
// plain text. A build fails while a required one is missing, so placeholders are never deployed; the dev server and
// tests show placeholders instead.
export function operator(): Plugin {
  let encoded = "";

  return {
    name: "legal:operator",
    configResolved(config) {
      const env = loadEnv(config.mode, typeof config.envDir === "string" ? config.envDir : config.root, "OPERATOR_");
      const entries = Object.entries(operatorVariables) as [keyof Operator, string][];
      const missing = entries
        .filter(([field, variable]) => !env[variable]?.trim() && optionalOperatorFields[field] === undefined)
        .map(([, variable]) => variable);

      if (missing.length > 0 && config.command === "build") {
        throw new Error(`Missing operator data: set ${missing.join(", ")} (see .env.example).`);
      }
      if (missing.length > 0) {
        config.logger.warn(`Operator data missing, showing placeholders: ${missing.join(", ")}`);
      }

      const operator = Object.fromEntries(
        entries.map(([field, variable]) => [field, env[variable]?.trim() || (optionalOperatorFields[field] ?? `[${variable}]`)]),
      ) as unknown as Operator;
      encoded = JSON.stringify(encode(operator, randomBytes(16)));
    },
    resolveId(id) {
      return id === MODULE_ID ? RESOLVED_ID : undefined;
    },
    load(id) {
      return id === RESOLVED_ID ? `export default ${encoded};` : undefined;
    },
  };
}
