import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import next from "@next/eslint-plugin-next";
import reactHooks from "eslint-plugin-react-hooks";
export default defineConfig([
  globalIgnores([".next/**", "node_modules/**", "next-env.d.ts", "tmp/**", "database/init-replica.js"]),
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { files: ["**/*.ts", "**/*.tsx"], plugins: { "@next/next": next, "react-hooks": reactHooks }, rules: {
    ...next.configs.recommended.rules,
    ...next.configs["core-web-vitals"].rules,
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "warn"
  } }
]);
